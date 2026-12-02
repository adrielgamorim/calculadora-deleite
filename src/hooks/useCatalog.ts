import { useMemo } from "react";
import { useMutation, useQuery, useQueryClient, type QueryClient } from "@tanstack/react-query";
import type { Bundle } from "@models/Bundle";
import type { Cake } from "@models/Cake";
import type { Config } from "@models/Config";
import type { Ingredient } from "@models/Ingredient";
import type { Base } from "@models/Base";
import { Endpoints } from "@data/Endpoints";
import { addDocument, deleteDocument, getDocuments, subscribeDocuments, updateDocument } from "@requests/requests";
import { hydrateBundles, hydrateCakes, indexById, normalizeBundle, normalizeCake, normalizeIngredient } from "@domain/catalog";
import { DEFAULT_CONFIG } from "@domain/pricing";
import { legacySizes, normalizeSize } from "@domain/sizes";
import type { Size } from "@models/Size";
import type { Order } from "@models/Order";
import type { Customer } from "@models/Customer";
import { normalizeOrder } from "@domain/orders";

/**
 * Shared, cached data layer (TanStack Query). Each collection is fetched once and shared
 * between pages; hydration happens in memory, so there are no per-document reads.
 */

export const queryKeys = {
  ingredients: ["ingredients"] as const,
  bundles: ["bundles"] as const,
  cakes: ["cakes"] as const,
  config: ["config"] as const,
  sizes: ["sizes"] as const,
  orders: ["orders"] as const,
  customers: ["customers"] as const,
};

interface LiveCollection {
  /** Latest snapshot (undefined until the first one arrives) */
  latest?: unknown[];
  ready?: Promise<unknown[]>;
}

/** One listener per collection and query client, kept for the whole session */
const liveCollections = new WeakMap<QueryClient, Map<string, LiveCollection>>();

/**
 * Query function backed by a Firestore listener instead of re-reading the collection:
 * the first call starts the listener and waits for its first snapshot; later snapshots
 * (own writes included, instantly) are pushed into the cache, and refetches (e.g. after
 * a mutation) just return the latest snapshot. Growing collections (sales, customers)
 * are then billed only for changed documents. If the listener fails (e.g. logout), it is
 * dropped and the next fetch starts a new one.
 */
function liveQueryFn<T, R>(queryClient: QueryClient, queryKey: readonly string[], endpoint: string, map: (doc: T) => R) {
  return (): Promise<R[]> => {
    let byEndpoint = liveCollections.get(queryClient);
    if (!byEndpoint) {
      byEndpoint = new Map();
      liveCollections.set(queryClient, byEndpoint);
    }
    const existing = byEndpoint.get(endpoint);
    if (existing?.latest) return Promise.resolve(existing.latest as R[]);
    if (existing?.ready) return existing.ready as Promise<R[]>;

    const entry: LiveCollection = {};
    const registry = byEndpoint;
    registry.set(endpoint, entry);
    entry.ready = new Promise<unknown[]>((resolve, reject) => {
      subscribeDocuments<T>(
        endpoint,
        docs => {
          const data = docs.map(map);
          const isFirst = entry.latest === undefined;
          entry.latest = data;
          if (isFirst) resolve(data);
          else queryClient.setQueryData(queryKey, data);
        },
        error => {
          if (registry.get(endpoint) === entry) registry.delete(endpoint);
          if (entry.latest === undefined) reject(error);
          else void queryClient.invalidateQueries({ queryKey });
        }
      );
    });
    return entry.ready as Promise<R[]>;
  };
}

export function useOrdersQuery() {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: queryKeys.orders,
    queryFn: liveQueryFn<Order, Order>(queryClient, queryKeys.orders, Endpoints.orders, normalizeOrder),
  });
}

export function useCustomersQuery() {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: queryKeys.customers,
    queryFn: liveQueryFn(queryClient, queryKeys.customers, Endpoints.customers, (customer: Customer) => customer),
  });
}

export function useIngredientsQuery() {
  return useQuery({
    queryKey: queryKeys.ingredients,
    queryFn: async () => (await getDocuments<Ingredient>(Endpoints.ingredients)).map(normalizeIngredient),
  });
}

export function useBundlesQuery() {
  return useQuery({
    queryKey: queryKeys.bundles,
    queryFn: async () => (await getDocuments<Bundle>(Endpoints.bundles)).map(normalizeBundle),
  });
}

export function useCakesQuery() {
  return useQuery({
    queryKey: queryKeys.cakes,
    queryFn: async () => (await getDocuments<Cake>(Endpoints.cakes)).map(normalizeCake),
  });
}

export function useConfigQuery() {
  return useQuery({
    queryKey: queryKeys.config,
    // Fields added after the document was saved get their defaults (e.g. priceStaleDays)
    queryFn: async () => ({ ...DEFAULT_CONFIG, ...(await getDocuments<Config>(Endpoints.config))[0] }),
  });
}

export function useSizesQuery() {
  return useQuery({
    queryKey: queryKeys.sizes,
    queryFn: async () => (await getDocuments<Size>(Endpoints.sizes)).map(normalizeSize),
  });
}

const EMPTY: never[] = [];

/** Ingredients, hydrated bundles and cakes, sizes and config, plus lookup maps. */
export function useCatalog() {
  const ingredientsQuery = useIngredientsQuery();
  const bundlesQuery = useBundlesQuery();
  const cakesQuery = useCakesQuery();
  const sizesQuery = useSizesQuery();
  const configQuery = useConfigQuery();

  const ingredients: Ingredient[] = ingredientsQuery.data ?? EMPTY;
  const rawBundles: Bundle[] = bundlesQuery.data ?? EMPTY;
  const rawCakes: Cake[] = cakesQuery.data ?? EMPTY;

  const ingredientsById = useMemo(() => indexById(ingredients), [ingredients]);
  const bundles = useMemo(() => hydrateBundles(rawBundles, ingredientsById), [rawBundles, ingredientsById]);
  const bundlesById = useMemo(() => indexById(bundles), [bundles]);
  const cakes = useMemo(() => hydrateCakes(rawCakes, ingredientsById, bundlesById), [rawCakes, ingredientsById, bundlesById]);

  const config = configQuery.data ?? DEFAULT_CONFIG;
  const storedSizes: Size[] = sizesQuery.data ?? EMPTY;
  // Before the migration there are no stored sizes: use the three legacy frames
  const isLegacySizes = storedSizes.length === 0;
  const sizes = useMemo(
    () => (isLegacySizes ? legacySizes(config) : [...storedSizes].sort((a, b) => a.name.localeCompare(b.name, "pt-BR", { numeric: true }))),
    [isLegacySizes, storedSizes, config]
  );
  const sizesById = useMemo(() => indexById(sizes), [sizes]);

  return {
    ingredients,
    bundles,
    cakes,
    ingredientsById,
    bundlesById,
    sizes,
    sizesById,
    isLegacySizes,
    config,
    isLoading: ingredientsQuery.isPending || bundlesQuery.isPending || cakesQuery.isPending || sizesQuery.isPending || configQuery.isPending,
    error: ingredientsQuery.error ?? bundlesQuery.error ?? cakesQuery.error ?? sizesQuery.error ?? configQuery.error,
  };
}

/** Create / update / delete for one collection; invalidates its cache on success. */
export function useEntityMutations<T extends Base>(endpoint: string, queryKey: readonly string[]) {
  const queryClient = useQueryClient();
  const onSuccess = () => queryClient.invalidateQueries({ queryKey });

  /** Creates or replaces fields of a document; resolves to its id. */
  const save = useMutation({
    mutationFn: async ({ id, data }: { id?: string | null; data: T }): Promise<string> => {
      if (id) {
        await updateDocument<T>(endpoint, id, data);
        return id;
      }
      return addDocument<T>(endpoint, data);
    },
    onSuccess,
  });

  /** Updates only some fields (e.g. status or paid flag). */
  const patch = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<T> }) => updateDocument<T>(endpoint, id, data),
    onSuccess,
  });

  const remove = useMutation({
    mutationFn: (id: string) => deleteDocument(endpoint, id),
    onSuccess,
  });

  return { save, patch, remove, isBusy: save.isPending || patch.isPending || remove.isPending };
}
