import type { Ingredient } from "@models/Ingredient";
import { helpers } from "@helpers/helpers";
import { Button } from "@components/atoms/Button";
import { Endpoints } from "@data/Endpoints";
import { useState } from "react";
import { Actions } from "@components/Actions";
import { useColumnSort } from "@hooks/useColumnSort";
import { usePagination } from "@hooks/usePagination";
import { IngredientForm } from "@components/IngredientForm";
import { queryKeys, useCatalog, useEntityMutations } from "@hooks/useCatalog";
import { hasDuplicateName, isIngredientUsedInBundles, isIngredientUsedInCakes } from "@domain/catalog";
import { Loading } from "@components/Loading";
import { RiMenuUnfold3Line } from "react-icons/ri";
import { SearchBar } from "@components/SearchBar";
import { useSearch } from "@hooks/useSearch";
import { ConfirmDialog } from "@components/ConfirmDialog";
import { Modal } from "@components/Modal";
import { useModal } from "@hooks/useModal";
import { useToastContext } from "@hooks/useToastContext";
import { FormActions } from "@components/form/FormActions";
import * as Table from "@components/table";
import * as Page from "@components/PageLayout.styled";

export function Ingredients() {
  const { ingredients, bundles, cakes, isLoading, error } = useCatalog();
  const { save, remove, isBusy } = useEntityMutations<Ingredient>(Endpoints.ingredients, queryKeys.ingredients);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<Ingredient | null>(null);
  const { searchTerm, setSearchTerm, filteredData } = useSearch(ingredients, ['name', 'unit']);
  const {data, sortColumn, sortDirection, handleSort} = useColumnSort<Ingredient>(filteredData);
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

  function openAddModal() {
    setEditingItem(null);
    formModal.open();
  }

  function openEditModal(ingredient: Ingredient) {
    setEditingItem(ingredient);
    formModal.open();
  }

  function closeFormModal() {
    formModal.close();
    setEditingItem(null);
  }

  async function handleSubmit(ingredient: Ingredient): Promise<void> {
    if (!ingredient.name || !ingredient.price || !ingredient.quantity || !ingredient.unit) {
      toast.error("Por favor, preencha os campos obrigatórios.");
      return;
    }

    // Parse decimal values
    const parsedIngredient: Ingredient = {
      name: ingredient.name.trim(),
      unit: ingredient.unit,
      price: helpers.parseDecimal(String(ingredient.price)),
      quantity: helpers.parseDecimal(String(ingredient.quantity))
    };

    if (!(parsedIngredient.price > 0) || !(parsedIngredient.quantity > 0)) {
      toast.error("Preço e quantidade devem ser números maiores que 0.");
      return;
    }

    if (hasDuplicateName(ingredients, parsedIngredient.name, editingItem?.id)) {
      toast.error("Já existe um ingrediente com este nome.");
      return;
    }

    try {
      await save.mutateAsync({ id: editingItem?.id, data: parsedIngredient });
      toast.success(editingItem ? "Ingrediente atualizado com sucesso!" : "Ingrediente adicionado com sucesso!");
      closeFormModal();
    } catch (err) {
      console.error(err);
      toast.error("Erro ao salvar o ingrediente. Tente novamente.");
    }
  }

  async function handleDelIngredient(id: string): Promise<void> {
    if (isIngredientUsedInBundles(id, bundles)) {
      toast.error("Este ingrediente está sendo usado em um conjunto e não pode ser removido.");
      return;
    }
    if (isIngredientUsedInCakes(id, cakes)) {
      toast.error("Este ingrediente está sendo usado em um bolo e não pode ser removido.");
      return;
    }

    setSelectedId(id);
    confirmDelete.open();
  }

  async function handleConfirmDelete(): Promise<void> {
    if (!selectedId) return;
    try {
      await remove.mutateAsync(selectedId);
      toast.success("Ingrediente removido com sucesso!");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao remover o ingrediente. Tente novamente.");
    } finally {
      confirmDelete.close();
      setSelectedId(null);
    }
  }

  return (
    <Page.PageContainer>
      <Page.PageHeader>
        <Page.PageTitle>Ingredientes</Page.PageTitle>
        
        <Page.PageActions>
          <SearchBar 
            value={searchTerm} 
            onChange={setSearchTerm}
            placeholder="Buscar por nome ou unidade."
          />
          
          <Button 
            onClick={openAddModal}
            variant="primary"
          >
            <RiMenuUnfold3Line size={20} />
            Adicionar Ingrediente
          </Button>
        </Page.PageActions>
      </Page.PageHeader>

      {isLoading ? (
        <Loading />
      ) : error ? (
        <Page.EmptyState>Erro ao carregar os ingredientes. Recarregue a página.</Page.EmptyState>
      ) : ingredients.length === 0 ? (
        <Page.EmptyState>Nenhum ingrediente encontrado.</Page.EmptyState>
      ) : (
        <Table.EntityTable
          data={paginatedData}
          columns={[
            { key: 'name', label: 'Nome' },
            { 
              key: 'price', 
              label: 'Preço',
              render: (item) => `R$ ${helpers.humanizePrice(item.price)}`
            },
            { 
              key: 'quantity', 
              label: 'Quantidade',
              render: (item) => `${item.quantity}${helpers.convertUnitForDisplay(item.unit)}`
            },
          ]}
          sortColumn={sortColumn}
          sortDirection={sortDirection}
          onSort={handleSort}
          renderActions={(ingredient) => (
            <Actions
              handleEdit={() => openEditModal(ingredient)}
              handleDelete={() => handleDelIngredient(ingredient.id!)}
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
        title={editingItem ? "Editar Ingrediente" : "Adicionar Ingrediente"}
        size="small"
        footer={
          <FormActions noDivider>
            <Button type="button" variant="secondary" onClick={closeFormModal}>
              Cancelar
            </Button>
            <Button type="submit" form="ingredient-form" variant="primary" disabled={isBusy}>
              {editingItem ? "Salvar Alterações" : "Adicionar Ingrediente"}
            </Button>
          </FormActions>
        }
      >
        <IngredientForm
          initialValues={editingItem}
          onSubmit={handleSubmit}
          onCancel={closeFormModal}
          isEditing={!!editingItem}
          hideActions
        />
      </Modal>

      <ConfirmDialog
        isOpen={confirmDelete.isOpen}
        title="Remover Ingrediente"
        message="Tem certeza que deseja remover este ingrediente?"
        confirmText="Remover"
        cancelText="Cancelar"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={confirmDelete.close}
      />
    </Page.PageContainer>
  );
}