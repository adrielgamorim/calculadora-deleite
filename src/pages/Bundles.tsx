import type { Bundle } from "@models/Bundle";
import type { MultiValue } from 'react-select';
import { Common } from "@data/Common";
import { helpers } from "@helpers/helpers";
import { useMemo, useState } from "react";
import { Endpoints } from "@data/Endpoints";
import { Button } from "@components/atoms/Button";
import { RiMenuUnfold3Line } from "react-icons/ri";
import { BundleForm } from "@components/BundleForm";
import { useColumnSort } from "@hooks/useColumnSort";
import { usePagination } from "@hooks/usePagination";
import { queryKeys, useCatalog, useEntityMutations } from "@hooks/useCatalog";
import { getBundleIssues, hasDuplicateName, isBundleUsedInCakes } from "@domain/catalog";
import { Badge } from "@components/atoms/Badge";
import { Loading } from "@components/Loading";
import { SearchBar } from "@components/SearchBar";
import { useSearch } from "@hooks/useSearch";
import { ConfirmDialog } from "@components/ConfirmDialog";
import { Modal } from "@components/Modal";
import { useModal } from "@hooks/useModal";
import { useToastContext } from "@hooks/useToastContext";
import { Actions } from "@components/Actions";
import { FormActions } from "@components/form/FormActions";
import * as Table from "@components/table";
import * as Page from "@components/PageLayout.styled";

export function Bundles() {
  const { bundles, ingredients, cakes, ingredientsById, isLoading, error } = useCatalog();
  const { save, remove, isBusy } = useEntityMutations<Bundle>(Endpoints.bundles, queryKeys.bundles);
  const [selectedIngredientIds, setSelectedIngredientIds] = useState<string[]>([]);
  const [recipeQuantities, setRecipeQuantities] = useState<Map<string, number>>(new Map());
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<Bundle | null>(null);
  const { searchTerm, setSearchTerm, filteredData } = useSearch(bundles, ['name']);
  const { data, sortColumn, sortDirection, handleSort } = useColumnSort<Bundle>(filteredData);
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
  } = usePagination(data, { initialPageSize: 10, storageKey: "bundles.pageSize", resetKey: searchTerm });
  const confirmDelete = useModal();
  const formModal = useModal();
  const toast = useToastContext();

  const issuesByBundle = useMemo(
    () => new Map(bundles.map(bundle => [bundle.id, getBundleIssues(bundle, ingredientsById)])),
    [bundles, ingredientsById]
  );

  function openAddModal() {
    setEditingItem(null);
    setSelectedIngredientIds([]);
    setRecipeQuantities(new Map());
    formModal.open();
  }

  function openEditModal(bundle: Bundle) {
    setEditingItem(bundle);
    // Ignore deleted ingredients
    const recipe = bundle.ingredients.filter(i => ingredientsById.has(i.ingredientId));
    setSelectedIngredientIds(recipe.map(i => i.ingredientId));
    setRecipeQuantities(new Map(recipe.map(i => [i.ingredientId, i.quantity])));
    formModal.open();
  }

  function closeFormModal() {
    formModal.close();
    setEditingItem(null);
    setSelectedIngredientIds([]);
    setRecipeQuantities(new Map());
  }

  function handleQuantityChange(ingredientId: string, quantity: number) {
    setRecipeQuantities(prev => new Map(prev).set(ingredientId, quantity));
  }

  async function handleSubmit(bundle: Bundle): Promise<void> {
    if (!bundle.name) {
      toast.error("Por favor, preencha o Nome.");
      return;
    }
    if (selectedIngredientIds.length <= 1) {
      toast.error("Por favor, selecione pelo menos dois ingredientes.");
      return;
    }

    if (hasDuplicateName(bundles, bundle.name, editingItem?.id)) {
      toast.error("Já existe um conjunto com este nome.");
      return;
    }

    const recipe = selectedIngredientIds.map(ingredientId => ({
      ingredientId,
      quantity: recipeQuantities.get(ingredientId) ?? 0,
    }));

    const missing = recipe.filter(i => !(i.quantity > 0)).map(i => ingredientsById.get(i.ingredientId)?.name);
    if (missing.length > 0) {
      toast.error(`Informe a quantidade da receita para: ${missing.join(", ")}.`);
      return;
    }

    const bundleData: Bundle = {
      name: bundle.name.trim(),
      ingredients: recipe,
    };

    try {
      await save.mutateAsync({ id: editingItem?.id, data: bundleData });
      if (editingItem) {
        const withOverrides = cakes.filter(c =>
          c.bundles?.some(b => b.id === editingItem.id && b.quantityOverrides.length > 0)
        ).length;
        toast.success(
          withOverrides > 0
            ? `Receita atualizada! ${withOverrides} bolo(s) com ajustes manuais mantêm os valores ajustados.`
            : "Receita atualizada! Os bolos que usam este conjunto já seguem a nova receita."
        );
      } else {
        toast.success("Conjunto adicionado com sucesso!");
      }
      closeFormModal();
    } catch (err) {
      console.error(err);
      toast.error("Erro ao salvar o conjunto. Tente novamente.");
    }
  }

  function handleDelBundle(id: string): void {
    if (isBundleUsedInCakes(id, cakes)) {
      toast.error("Este conjunto está sendo usado em um bolo e não pode ser removido.");
      return;
    }
    setSelectedId(id);
    confirmDelete.open();
  }

  async function handleConfirmDelete(): Promise<void> {
    if (!selectedId) return;
    try {
      await remove.mutateAsync(selectedId);
      toast.success("Conjunto removido com sucesso!");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao remover o conjunto. Tente novamente.");
    } finally {
      confirmDelete.close();
      setSelectedId(null);
    }
  }

  function getIngredientOptionsForSelect(): { value: string; label: string }[] {
    return helpers.getIngredientOptionsForSelect(ingredients);
  }

  function handleOptionsChange(selectedOptions: MultiValue<{ value: string; label: string }>): void {
    const ids = selectedOptions ? selectedOptions.map(option => option.value) : [];
    setSelectedIngredientIds(ids);
  }

  return (
    <Page.PageContainer>
      <Page.PageHeader>
        <Page.PageTitle>Conjuntos</Page.PageTitle>

        <Page.PageActions>
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Buscar por nome."
          />

          <Button onClick={openAddModal} variant="primary">
            <RiMenuUnfold3Line size={20} />
            Adicionar Conjunto
          </Button>
        </Page.PageActions>
      </Page.PageHeader>

      {isLoading ? (
        <Loading />
      ) : error ? (
        <Page.EmptyState>Erro ao carregar os conjuntos. Recarregue a página.</Page.EmptyState>
      ) : bundles.length === 0 ? (
        <Page.EmptyState>Nenhum conjunto encontrado.</Page.EmptyState>
      ) : (
        <Table.EntityTable
          data={paginatedData}
          columns={[
            {
              key: 'name',
              label: 'Nome',
              render: (bundle) => {
                const issues = issuesByBundle.get(bundle.id) ?? [];
                return (
                  <>
                    {bundle.name}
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
              key: 'hydratedIngredients',
              label: 'Receita',
              sortable: false,
              render: (bundle) => (
                <>
                  {bundle.hydratedIngredients?.map((item, index) => (
                    <span key={item.ingredientId}>
                      {item.ingredient.name.trim()} ({item.quantity}{helpers.convertUnitForDisplay(item.ingredient.unit)})
                      {index < bundle.hydratedIngredients!.length - 1 && Common.tableItemSeparator}
                    </span>
                  ))}
                </>
              )
            },
          ]}
          sortColumn={sortColumn}
          sortDirection={sortDirection}
          onSort={handleSort}
          renderActions={(bundle) => (
            <Actions
              handleEdit={() => openEditModal(bundle)}
              handleDelete={() => handleDelBundle(bundle.id!)}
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
      )}

      <Modal
        isOpen={formModal.isOpen}
        onClose={closeFormModal}
        title={editingItem ? "Editar Conjunto" : "Adicionar Conjunto"}
        size="small"
        footer={
          <FormActions noDivider>
            <Button type="button" variant="secondary" onClick={closeFormModal}>
              Cancelar
            </Button>
            <Button type="submit" form="bundle-form" variant="primary" disabled={isBusy}>
              {editingItem ? "Salvar Alterações" : "Adicionar Conjunto"}
            </Button>
          </FormActions>
        }
      >
        <BundleForm
          key={editingItem?.id ?? "new"}
          initialValues={editingItem}
          onSubmit={handleSubmit}
          onCancel={closeFormModal}
          handleOptionsChange={handleOptionsChange}
          getIngredientOptionsForSelect={getIngredientOptionsForSelect}
          selectedIngredientIds={selectedIngredientIds}
          ingredientsById={ingredientsById}
          quantities={recipeQuantities}
          onQuantityChange={handleQuantityChange}
          isEditing={!!editingItem}
          hideActions
        />
      </Modal>

      <ConfirmDialog
        isOpen={confirmDelete.isOpen}
        title="Remover Conjunto"
        message="Tem certeza que deseja remover este conjunto?"
        confirmText="Remover"
        cancelText="Cancelar"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={confirmDelete.close}
      />
    </Page.PageContainer>
  );
}
