import { useState } from "react";
import { RiMenuUnfold3Line } from "react-icons/ri";
import type { Size } from "@models/Size";
import { Endpoints } from "@data/Endpoints";
import { helpers } from "@helpers/helpers";
import { Button } from "@components/atoms/Button";
import { Input } from "@components/atoms/Input";
import { Actions } from "@components/Actions";
import { ConfirmDialog } from "@components/ConfirmDialog";
import { Loading } from "@components/Loading";
import { Modal } from "@components/Modal";
import { FormActions } from "@components/form/FormActions";
import { FormGroup } from "@components/form/FormGroup";
import { HelperText } from "@components/form/FormText";
import { Label } from "@components/form/Label";
import { useModal } from "@hooks/useModal";
import { useToastContext } from "@hooks/useToastContext";
import { useColumnSort } from "@hooks/useColumnSort";
import { queryKeys, useCatalog, useEntityMutations } from "@hooks/useCatalog";
import { replaceDocuments } from "@requests/requests";
import { hasDuplicateName } from "@domain/catalog";
import { formatPrice, validateSize } from "@domain/pricing";
import { isSizeUsedInCakes, serializeSize } from "@domain/sizes";
import { useQueryClient } from "@tanstack/react-query";
import * as Table from "@components/table";
import * as Page from "@components/PageLayout.styled";

type FormData = { name: string; slices: string; packagingPrice: string };
const EMPTY_FORM: FormData = { name: "", slices: "", packagingPrice: "" };

export function Sizes() {
  const { sizes, cakes, isLegacySizes, isLoading, error } = useCatalog();
  const { save, remove, isBusy } = useEntityMutations<Size>(Endpoints.sizes, queryKeys.sizes);
  const queryClient = useQueryClient();
  const { data, sortColumn, sortDirection, handleSort } = useColumnSort<Size>(sizes);
  const [editingItem, setEditingItem] = useState<Size | null>(null);
  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const formModal = useModal();
  const confirmDelete = useModal();
  const toast = useToastContext();

  function openAddModal() {
    setEditingItem(null);
    setForm(EMPTY_FORM);
    formModal.open();
  }

  function openEditModal(size: Size) {
    setEditingItem(size);
    setForm({
      name: size.name,
      slices: String(size.slices),
      packagingPrice: String(size.packagingPrice).replace(".", ","),
    });
    formModal.open();
  }

  function closeFormModal() {
    formModal.close();
    setEditingItem(null);
  }

  /** The first change materializes the three legacy frames as stored sizes. */
  async function persistLegacySizes() {
    if (!isLegacySizes) return;
    await replaceDocuments(sizes.map(s => ({ collection: Endpoints.sizes, id: s.id!, data: serializeSize(s) })));
    await queryClient.invalidateQueries({ queryKey: queryKeys.sizes });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const size: Size = {
      name: form.name.trim(),
      slices: Number(form.slices),
      packagingPrice: helpers.parseDecimal(form.packagingPrice || "0"),
    };

    const errors = validateSize(size);
    if (errors.length > 0) {
      errors.forEach(message => toast.error(message));
      return;
    }
    if (hasDuplicateName(sizes, size.name, editingItem?.id)) {
      toast.error("Já existe um tamanho com este nome.");
      return;
    }

    try {
      await persistLegacySizes();
      await save.mutateAsync({ id: editingItem?.id, data: serializeSize(size) });
      toast.success(editingItem ? "Tamanho atualizado com sucesso!" : "Tamanho adicionado com sucesso!");
      closeFormModal();
    } catch (err) {
      console.error(err);
      toast.error("Erro ao salvar o tamanho. Tente novamente.");
    }
  }

  function handleDelete(id: string) {
    if (isSizeUsedInCakes(id, cakes)) {
      toast.error("Este tamanho está sendo usado em um bolo e não pode ser removido.");
      return;
    }
    setSelectedId(id);
    confirmDelete.open();
  }

  async function handleConfirmDelete() {
    if (!selectedId) return;
    try {
      await persistLegacySizes();
      await remove.mutateAsync(selectedId);
      toast.success("Tamanho removido com sucesso!");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao remover o tamanho. Tente novamente.");
    } finally {
      confirmDelete.close();
      setSelectedId(null);
    }
  }

  function renderTable() {
    if (isLoading) return <Loading />;
    if (error) return <Page.EmptyState>Erro ao carregar os tamanhos. Recarregue a página.</Page.EmptyState>;
    if (sizes.length === 0) return <Page.EmptyState>Nenhum tamanho cadastrado.</Page.EmptyState>;

    return (
      <Table.EntityTable
        data={data}
        columns={[
          { key: 'name', label: 'Nome' },
          { key: 'slices', label: 'Fatias' },
          { key: 'packagingPrice', label: 'Embalagem', render: (size) => `R$ ${formatPrice(size.packagingPrice)}` },
        ]}
        sortColumn={sortColumn}
        sortDirection={sortDirection}
        onSort={handleSort}
        renderActions={(size) => (
          <Actions handleEdit={() => openEditModal(size)} handleDelete={() => handleDelete(size.id!)} />
        )}
      />
    );
  }

  return (
    <Page.PageContainer>
      <Page.PageHeader>
        <Page.PageTitle>Tamanhos</Page.PageTitle>
        <Page.PageActions>
          <Button onClick={openAddModal} variant="primary">
            <RiMenuUnfold3Line size={20} />
            Adicionar Tamanho
          </Button>
        </Page.PageActions>
      </Page.PageHeader>

      {renderTable()}

      <Modal
        isOpen={formModal.isOpen}
        onClose={closeFormModal}
        title={editingItem ? "Editar Tamanho" : "Adicionar Tamanho"}
        size="small"
        footer={
          <FormActions noDivider>
            <Button type="button" variant="secondary" onClick={closeFormModal}>Cancelar</Button>
            <Button type="submit" form="size-form" variant="primary" disabled={isBusy}>
              {editingItem ? "Salvar Alterações" : "Adicionar Tamanho"}
            </Button>
          </FormActions>
        }
      >
        <form id="size-form" onSubmit={handleSubmit}>
          <FormGroup>
            <Label htmlFor="size-name" required>Nome</Label>
            <Input id="size-name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Ex: Aro 20, Bolo de pote" fullWidth />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="size-slices" required>Fatias / porções</Label>
            <Input id="size-slices" type="number" min="1" step="1" value={form.slices} onChange={e => setForm({ ...form, slices: e.target.value })} fullWidth />
            <HelperText>Usado para o preço por fatia. Para itens vendidos inteiros, use 1.</HelperText>
          </FormGroup>
          <FormGroup>
            <Label htmlFor="size-packaging">Embalagem (R$)</Label>
            <Input id="size-packaging" value={form.packagingPrice} onChange={e => setForm({ ...form, packagingPrice: e.target.value })} placeholder="Ex: 5,00" fullWidth />
          </FormGroup>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={confirmDelete.isOpen}
        title="Remover Tamanho"
        message="Tem certeza que deseja remover este tamanho?"
        confirmText="Remover"
        cancelText="Cancelar"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={confirmDelete.close}
      />
    </Page.PageContainer>
  );
}
