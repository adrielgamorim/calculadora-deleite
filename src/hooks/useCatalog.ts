import { useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Bundle } from "@models/Bundle";
import type { Cake } from "@models/Cake";
import type { Config } from "@models/Config";
import type { Ingredient } from "@models/Ingredient";
import type { Base } from "@models/Base";
import { Endpoints } from "@data/Endpoints";
import { addDocument, deleteDocument, getDocuments, updateDocument } from "@requests/requests";
import { hydrateBundles, hydrateCakes, indexById, normalizeBundle, normalizeCake, normalizeIngredient } from "@domain/catalog";
import { DEFAULT_CONFIG } from "@domain/pricing";

/**
 * Shared, cached data layer (TanStack Query). Each collection is fetched once and shared
 * between pages; hydration happens in memory, so there are no per-document reads.
 */

export const queryKeys = {
  ingredients: ["ingredients"] as const,
  bundles: ["bundles"] as const,
  cakes: ["cakes"] as const,
  config: ["config"] as const,
};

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
    queryFn: async () => (await getDocuments<Config>(Endpoints.config))[0] ?? DEFAULT_CONFIG,
  });
}

const EMPTY: never[] = [];

/** Ingredients, hydrated bundles and hydrated cakes, plus lookup maps. */
export function useCatalog() {
  const ingredientsQuery = useIngredientsQuery();
  const bundlesQuery = useBundlesQuery();
  const cakesQuery = useCakesQuery();

  const ingredients: Ingredient[] = ingredientsQuery.data ?? EMPTY;
  const rawBundles: Bundle[] = bundlesQuery.data ?? EMPTY;
  const rawCakes: Cake[] = cakesQuery.data ?? EMPTY;

  const ingredientsById = useMemo(() => indexById(ingredients), [ingredients]);
  const bundles = useMemo(() => hydrateBundles(rawBundles, ingredientsById), [rawBundles, ingredientsById]);
  const bundlesById = useMemo(() => indexById(bundles), [bundles]);
  const cakes = useMemo(() => hydrateCakes(rawCakes, ingredientsById, bundlesById), [rawCakes, ingredientsById, bundlesById]);

  return {
    ingredients,
    bundles,
    cakes,
    ingredientsById,
    bundlesById,
    isLoading: ingredientsQuery.isPending || bundlesQuery.isPending || cakesQuery.isPending,
    error: ingredientsQuery.error ?? bundlesQuery.error ?? cakesQuery.error,
  };
}

/** Create / update / delete for one collection; invalidates its cache on success. */
export function useEntityMutations<T extends Base>(endpoint: string, queryKey: readonly string[]) {
  const queryClient = useQueryClient();
  const onSuccess = () => queryClient.invalidateQueries({ queryKey });

  const save = useMutation({
    mutationFn: async ({ id, data }: { id?: string | null; data: T }): Promise<void> => {
      if (id) await updateDocument<T>(endpoint, id, data);
      else await addDocument<T>(endpoint, data);
    },
    onSuccess,
  });

  const remove = useMutation({
    mutationFn: (id: string) => deleteDocument(endpoint, id),
    onSuccess,
  });

  return { save, remove, isBusy: save.isPending || remove.isPending };
}
