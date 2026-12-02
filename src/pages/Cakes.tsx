import type { Cake } from "@models/Cake";
import { Common } from "@data/Common";
import { helpers } from "@helpers/helpers";
import { Button } from "@components/atoms/Button";
import { Badge } from "@components/atoms/Badge";
import { Endpoints } from "@data/Endpoints";
import { useMemo, useState } from "react";
import { CakeForm } from "@components/CakeForm";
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
import { sizeName } from "@domain/sizes";
import * as Table from "@components/table";
import * as Page from "@components/PageLayout.styled";

type CakeRow = Cake & { sizeName: string };

const SEARCH_FIELDS: (keyof CakeRow)[] = ['name', 'sizeName'];
const convertUnit = (unit: string) => helpers.convertUnitForDisplay(unit);

type FormMode =
  | { kind: "add" }
  | { kind: "edit"; cake: Cake }
  | { kind: "duplicate"; source: Cake };

export function Cakes() {
  const { cakes, bundles, ingredients, sizes, ingredientsById, bundlesById, sizesById, isLoading, error } = useCatalog();
  const { save, remove, isBusy } = useEntityMutations<Cake>(Endpoints.cakes, queryKeys.cakes);
  const [formMode, setFormMode] = useState<FormMode>({ kind: "add" });
  const [formKey, setFormKey] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const rows: CakeRow[] = useMemo(
    () => cakes.map(cake => ({ ...cake, sizeName: sizeName(cake.frame, sizesById) })),
    [cakes, sizesById]
  );
  const { searchTerm, setSearchTerm, filteredData } = useSearch(rows, SEARCH_FIELDS);
  const { data, sortColumn, sortDirection, handleSort } = useColumnSort<CakeRow>(filteredData);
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
  } = usePagination(data, { initialPageSize: 10, storageKey: "cakes.pageSize", resetKey: searchTerm });
  const confirmDelete = useModal();
  const formModal = useModal();
  const toast = useToastContext();

  const issuesByCake = useMemo(
    () => new Map(cakes.map(cake => [cake.id, getCakeIssues(cake, ingredientsById, bundlesById)])),
    [cakes, ingredientsById, bundlesById]
  );

  function openForm(mode: FormMode): void {
    setFormMode(mode);
    setFormKey(k => k + 1); // remount the form with fresh state
    formModal.open();
  }

  const editingId = formMode.kind === "edit" ? formMode.cake.id : null;
  const initialValues =
    formMode.kind === "edit" ? formMode.cake
    : formMode.kind === "duplicate" ? { ...formMode.source, id: undefined, name: `${formMode.source.name} (cópia)` }
    : null;

  async function handleSubmit(cakeData: Cake): Promise<void> {
    if (!cakeData.name) {
      toast.error("Por favor, preencha o campo Nome.");
      return;
    }

    if (!sizesById.has(cakeData.frame)) {
      toast.error("Por favor, selecione o tamanho do Bolo.");
      return;
    }

    if ((cakeData.ingredients?.length ?? 0) + (cakeData.bundles?.length ?? 0) === 0) {
      toast.error("Por favor, selecione pelo menos um ingrediente ou conjunto.");
      return;
    }

    if (hasDuplicateName(cakes, cakeData.name, editingId, c => c.frame === cakeData.frame)) {
      toast.error("Já existe um bolo com este nome neste tamanho.");
      return;
    }

    // Extra ingredients need a quantity; bundle quantities may be 0 (= not used in this cake)
    const missing = (cakeData.ingredients ?? [])
      .filter(i => !(i.quantity > 0))
      .map(i => ingredientsById.get(i.ingredientId)?.name);
    if (missing.length > 0) {
      toast.error(`Informe uma quantidade maior que 0 para: ${missing.join(", ")}.`);
      return;
    }

    try {
      await save.mutateAsync({ id: editingId, data: cakeData });
      toast.success(editingId ? "Bolo atualizado com sucesso!" : "Bolo adicionado com sucesso!");
      formModal.close();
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
          { key: 'sizeName', label: 'Tamanho' },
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
                      convertUnitForDisplay={convertUnit}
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
            label: 'Ingredientes extras',
            sortable: false,
            render: (cake) => (
              <>
                {cake.hydratedIngredients && cake.hydratedIngredients.length > 0 ? (
                  cake.hydratedIngredients.map((hydrated, index) => (
                    <span key={hydrated.ingredientId}>
                      {hydrated.ingredient.name} ({hydrated.quantity}{convertUnit(hydrated.ingredient.unit)})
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
            handleEdit={() => openForm({ kind: "edit", cake })}
            handleDuplicate={() => openForm({ kind: "duplicate", source: cake })}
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

  const title = formMode.kind === "edit" ? "Editar Bolo" : formMode.kind === "duplicate" ? "Duplicar Bolo" : "Adicionar Bolo";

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

          <Button onClick={() => openForm({ kind: "add" })} variant="primary">
            <RiMenuUnfold3Line size={20} />
            Adicionar Bolo
          </Button>
        </Page.PageActions>
      </Page.PageHeader>

      <Modal
        isOpen={formModal.isOpen}
        onClose={formModal.close}
        title={title}
        size="small"
        footer={
          <FormActions noDivider>
            <Button type="button" variant="secondary" onClick={formModal.close}>
              Cancelar
            </Button>
            <Button type="submit" form="cake-form" variant="primary" disabled={isBusy}>
              {formMode.kind === "edit" ? "Salvar Alterações" : formMode.kind === "duplicate" ? "Salvar cópia" : "Adicionar Bolo"}
            </Button>
          </FormActions>
        }
      >
        <CakeForm
          key={formKey}
          initialValues={initialValues}
          ingredients={ingredients}
          bundles={bundles}
          sizes={sizes}
          onSubmit={handleSubmit}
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
