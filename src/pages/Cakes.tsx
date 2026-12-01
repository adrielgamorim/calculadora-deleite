import type { Cake } from "@models/Cake";
import { Common } from "@data/Common";
import { isFrame } from "@data/Frames";
import { helpers } from "@helpers/helpers";
import { Button } from "@components/atoms/Button";
import { Badge } from "@components/atoms/Badge";
import { Endpoints } from "@data/Endpoints";
import { useMemo, useState } from "react";
import { CakeForm, type CakeFormValues } from "@components/CakeForm";
import { RiMenuUnfold3Line } from "react-icons/ri";
import { useColumnSort } from "@hooks/useColumnSort";
import { usePagination } from "@hooks/usePagination";
import { SearchBar } from "@components/SearchBar";
import { useSearch } from "@hooks/useSearch";
import { ConfirmDialog } from "@components/ConfirmDialog";
import { FormActions } from "@components/form/FormActions";
import { Modal } from "@components/Modal";
import { useModal } from "@hooks/useModal";
import { useToastContext } from "@hooks/useToastContext";
import { Actions } from "@components/Actions";
import { BundleDetails } from "@components/BundleDetails";
import { Loading } from "@components/Loading";
import { queryKeys, useCatalog, useEntityMutations } from "@hooks/useCatalog";
import { getCakeIssues, hasDuplicateName } from "@domain/catalog";
import * as Table from "@components/table";
import * as Page from "@components/PageLayout.styled";

const SEARCH_FIELDS: (keyof Cake)[] = ['name', 'frame'];

export function Cakes() {
  const { cakes, bundles, ingredients, ingredientsById, bundlesById, isLoading, error } = useCatalog();
  const { save, remove, isBusy } = useEntityMutations<Cake>(Endpoints.cakes, queryKeys.cakes);
  const [selectedIngredientIds, setSelectedIngredientIds] = useState<string[]>([]);
  const [selectedBundleIds, setSelectedBundleIds] = useState<string[]>([]);
  const [ingredientQuantities, setIngredientQuantities] = useState<Map<string, number>>(new Map());
  const [bundleIngredientQuantities, setBundleIngredientQuantities] = useState<Map<string, Map<string, number>>>(new Map());
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<Cake | null>(null);
  const { searchTerm, setSearchTerm, filteredData } = useSearch(cakes, SEARCH_FIELDS);
  const { data, sortColumn, sortDirection, handleSort } = useColumnSort<Cake>(filteredData);
  const {
    paginatedData,
    currentPage,
    pageSize,
    totalPages,
    totalItems,
    goToPage,
    setPageSize,
    canGoNext,
    canGoPrevious,
  } = usePagination(data, { initialPageSize: 10 });
  const confirmDelete = useModal();
  const formModal = useModal();
  const toast = useToastContext();

  const issuesByCake = useMemo(
    () => new Map(cakes.map(cake => [cake.id, getCakeIssues(cake, ingredientsById, bundlesById)])),
    [cakes, ingredientsById, bundlesById]
  );

  function resetFormState(): void {
    setEditingItem(null);
    setSelectedIngredientIds([]);
    setSelectedBundleIds([]);
    setIngredientQuantities(new Map());
    setBundleIngredientQuantities(new Map());
  }

  function openAddModal(): void {
    resetFormState();
    formModal.open();
  }

  function openEditModal(cake: Cake): void {
    setEditingItem(cake);

    // Ignore references to deleted ingredients/bundles
    const directIngredients = (cake.ingredients ?? []).filter(i => ingredientsById.has(i.ingredientId));
    const cakeBundles = (cake.bundles ?? []).filter(b => bundlesById.has(b.id));

    setSelectedIngredientIds(directIngredients.map(i => i.ingredientId));
    setIngredientQuantities(new Map(directIngredients.map(i => [i.ingredientId, i.quantity])));
    setSelectedBundleIds(cakeBundles.map(b => b.id));
    // Effective quantities: recipe with this cake's overrides applied
    setBundleIngredientQuantities(new Map(
      cakeBundles.map(b => {
        const overrides = new Map(b.quantityOverrides.map(o => [o.ingredientId, o.quantity]));
        const recipe = bundlesById.get(b.id)!.ingredients;
        return [b.id, new Map(recipe.map(i => [i.ingredientId, overrides.get(i.ingredientId) ?? i.quantity]))];
      })
    ));
    formModal.open();
  }

  function closeFormModal(): void {
    resetFormState();
    formModal.close();
  }

  async function handleSubmit({ name, frame }: CakeFormValues): Promise<void> {
    const trimmedName = name.trim();

    if (!trimmedName) {
      toast.error("Por favor, preencha o campo Nome.");
      return;
    }

    if (!isFrame(frame)) {
      toast.error("Por favor, selecione o tamanho do Bolo.");
      return;
    }

    if (selectedIngredientIds.length + selectedBundleIds.length === 0) {
      toast.error("Por favor, selecione pelo menos um ingrediente ou conjunto.");
      return;
    }

    if (hasDuplicateName(cakes, trimmedName, editingItem?.id, c => c.frame === frame)) {
      toast.error("Já existe um bolo com este nome neste tamanho.");
      return;
    }

    // Only quantities that differ from the bundle's recipe are stored (overrides)
    const cakeBundles = selectedBundleIds.map(bundleId => {
      const recipe = bundlesById.get(bundleId)?.ingredients ?? [];
      const quantities = bundleIngredientQuantities.get(bundleId);
      return {
        id: bundleId,
        quantityOverrides: recipe.flatMap(item => {
          const quantity = quantities?.get(item.ingredientId) ?? item.quantity;
          return quantity !== item.quantity ? [{ ingredientId: item.ingredientId, quantity }] : [];
        })
      };
    });

    const cakeData: Cake = {
      name: trimmedName,
      frame,
      ingredients: selectedIngredientIds.map(ingredientId => ({
        ingredientId,
        quantity: ingredientQuantities.get(ingredientId) ?? 0
      })),
      bundles: cakeBundles
    };

    // Extra ingredients need a quantity; bundle quantities may be 0 (= not used in this cake)
    const missing = cakeData.ingredients!
      .filter(i => !(i.quantity > 0))
      .map(i => ingredientsById.get(i.ingredientId)?.name);
    if (missing.length > 0) {
      toast.error(`Informe uma quantidade maior que 0 para: ${missing.join(", ")}.`);
      return;
    }

    try {
      await save.mutateAsync({ id: editingItem?.id, data: cakeData });
      toast.success(editingItem ? "Bolo atualizado com sucesso!" : "Bolo adicionado com sucesso!");
      closeFormModal();
    } catch (err) {
      console.error(err);
      toast.error("Erro ao salvar o bolo. Tente novamente.");
    }
  }

  function handleDelCake(id: string): void {
    setSelectedId(id);
    confirmDelete.open();
  }

  async function handleConfirmDelete(): Promise<void> {
    if (!selectedId) return;
    try {
      await remove.mutateAsync(selectedId);
      toast.success("Bolo removido com sucesso!");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao remover o bolo. Tente novamente.");
    } finally {
      confirmDelete.close();
      setSelectedId(null);
    }
  }

  function getIngredientOptionsForSelect(): { value: string; label: string }[] {
    return helpers.getIngredientOptionsForSelect(ingredients);
  }

  function getBundleOptionsForSelect(): { value: string; label: string }[] {
    return bundles
      .map(bundle => ({ value: bundle.id!, label: bundle.name }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }

  function renderTable() {
    if (isLoading) return <Loading />;
    if (error) return <Page.EmptyState>Erro ao carregar os bolos. Recarregue a página.</Page.EmptyState>;
    if (cakes.length === 0) return <Page.EmptyState>Nenhum bolo encontrado.</Page.EmptyState>;

    return (
      <Table.EntityTable
        data={paginatedData}
        columns={[
          {
            key: 'name',
            label: 'Nome',
            render: (cake) => {
              const issues = issuesByCake.get(cake.id) ?? [];
              return (
                <>
                  {cake.name}
                  {issues.length > 0 && (
                    <>
                      {" "}
                      <Badge variant="warning" size="small" title={issues.join("\n")}>
                        ⚠ Revisar
                      </Badge>
                    </>
                  )}
                </>
              );
            }
          },
          {
            key: 'frame',
            label: 'Tamanho',
            render: (cake) => helpers.getFrameName(cake.frame)
          },
          {
            key: 'hydratedBundles',
            label: 'Conjuntos',
            sortable: false,
            render: (cake) => (
              <>
                {cake.hydratedBundles && cake.hydratedBundles.length > 0 ? (
                  cake.hydratedBundles.map(hydrated => (
                    <BundleDetails
                      key={hydrated.id}
                      bundleName={hydrated.bundle.name}
                      ingredients={hydrated.hydratedQuantities || []}
                      convertUnitForDisplay={helpers.convertUnitForDisplay}
                    />
                  ))
                ) : (
                  Common.noTableItemFoundContent
                )}
              </>
            )
          },
          {
            key: 'hydratedIngredients',
            label: 'Ingredientes',
            sortable: false,
            render: (cake) => (
              <>
                {cake.hydratedIngredients && cake.hydratedIngredients.length > 0 ? (
                  cake.hydratedIngredients.map((hydrated, index) => (
                    <span key={hydrated.ingredientId}>
                      {hydrated.ingredient.name} ({hydrated.quantity}{helpers.convertUnitForDisplay(hydrated.ingredient.unit)})
                      {index < cake.hydratedIngredients!.length - 1 && Common.tableItemSeparator}
                    </span>
                  ))
                ) : (
                  Common.noTableItemFoundContent
                )}
              </>
            )
          },
        ]}
        sortColumn={sortColumn}
        sortDirection={sortDirection}
        onSort={handleSort}
        renderActions={(cake) => (
          <Actions
            handleEdit={() => openEditModal(cake)}
            handleDelete={() => handleDelCake(cake.id!)}
          />
        )}
        pagination={{
          currentPage,
          totalPages,
          totalItems,
          pageSize,
          onPageChange: goToPage,
          onPageSizeChange: setPageSize,
          canGoPrevious,
          canGoNext,
        }}
      />
    );
  }

  return (
    <Page.PageContainer>
      <Page.PageHeader>
        <Page.PageTitle>Bolos</Page.PageTitle>

        <Page.PageActions>
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Buscar por nome ou tamanho."
          />

          <Button onClick={openAddModal} variant="primary">
            <RiMenuUnfold3Line size={20} />
            Adicionar Bolo
          </Button>
        </Page.PageActions>
      </Page.PageHeader>

      <Modal
        isOpen={formModal.isOpen}
        onClose={closeFormModal}
        title={editingItem ? "Editar Bolo" : "Adicionar Bolo"}
        size="small"
        footer={
          <FormActions noDivider>
            <Button type="button" variant="secondary" onClick={closeFormModal}>
              Cancelar
            </Button>
            <Button type="submit" form="cake-form" variant="primary" disabled={isBusy}>
              {editingItem ? "Salvar Alterações" : "Adicionar Bolo"}
            </Button>
          </FormActions>
        }
      >
        <CakeForm
          initialValues={editingItem || undefined}
          onSubmit={handleSubmit}
          onCancel={closeFormModal}
          isEditing={!!editingItem}
          getIngredientOptionsForSelect={getIngredientOptionsForSelect}
          getBundleOptionsForSelect={getBundleOptionsForSelect}
          ingredients={ingredients}
          bundles={bundles}
          selectedIngredientIds={selectedIngredientIds}
          setSelectedIngredientIds={setSelectedIngredientIds}
          selectedBundleIds={selectedBundleIds}
          setSelectedBundleIds={setSelectedBundleIds}
          ingredientQuantities={ingredientQuantities}
          setIngredientQuantities={setIngredientQuantities}
          bundleIngredientQuantities={bundleIngredientQuantities}
          setBundleIngredientQuantities={setBundleIngredientQuantities}
          hideActions
        />
      </Modal>

      {renderTable()}

      <ConfirmDialog
        isOpen={confirmDelete.isOpen}
        title="Remover Bolo"
        message="Tem certeza que deseja remover este bolo?"
        confirmText="Remover"
        cancelText="Cancelar"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={confirmDelete.close}
      />
    </Page.PageContainer>
  );
}
