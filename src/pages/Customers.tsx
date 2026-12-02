import { useMemo, useState } from "react";
import styled from "styled-components";
import { RiMenuUnfold3Line, RiHistoryLine, RiUserAddLine } from "react-icons/ri";
import type { Customer } from "@models/Customer";
import { Endpoints } from "@data/Endpoints";
import { Button } from "@components/atoms/Button";
import { Badge } from "@components/atoms/Badge";
import { Input } from "@components/atoms/Input";
import { Actions } from "@components/Actions";
import { ConfirmDialog } from "@components/ConfirmDialog";
import { Loading } from "@components/Loading";
import { Modal } from "@components/Modal";
import { SearchBar } from "@components/SearchBar";
import { WhatsAppLink } from "@components/WhatsAppLink";
import { FormActions } from "@components/form/FormActions";
import { FormGroup } from "@components/form/FormGroup";
import { Label } from "@components/form/Label";
import { useModal } from "@hooks/useModal";
import { useToastContext } from "@hooks/useToastContext";
import { useColumnSort } from "@hooks/useColumnSort";
import { usePagination } from "@hooks/usePagination";
import { useSearch } from "@hooks/useSearch";
import { queryKeys, useCustomersQuery, useEntityMutations, useOrdersQuery } from "@hooks/useCatalog";
import { hasDuplicateName } from "@domain/catalog";
import { STATUS_LABELS, customerSuggestions, formatDayLabel, orderTotals, toISODate } from "@domain/orders";
import { customerHistory, type CustomerHistory } from "@domain/salesStats";
import { formatPhone } from "@domain/whatsapp";
import { formatPrice } from "@domain/pricing";
import * as Table from "@components/table";
import * as Page from "@components/PageLayout.styled";

const TextArea = styled.textarea`
  width: 100%;
  min-height: 70px;
  padding: ${props => props.theme.spacing.sm};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 8px;
  background: ${props => props.theme.colors.surface};
  color: ${props => props.theme.colors.textPrimary};
  font: inherit;
`;

const Unsaved = styled.section`
  margin-top: ${props => props.theme.spacing.lg};

  h2 { font-size: ${props => props.theme.typography.fontSize.lg}; }
  ul { list-style: none; padding: 0; margin: 0; }
  li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: ${props => props.theme.spacing.sm};
    padding: ${props => props.theme.spacing.xs} 0;
    border-top: 1px dashed ${props => props.theme.colors.border};
  }
`;

const HistoryList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;

  li {
    display: flex;
    flex-wrap: wrap;
    gap: ${props => props.theme.spacing.sm};
    padding: ${props => props.theme.spacing.xs} 0;
    border-top: 1px dashed ${props => props.theme.colors.border};
  }
`;

type CustomerRow = Customer & CustomerHistory & { phoneLabel: string };
type FormData = { name: string; phone: string; address: string; notes: string };

const SEARCH_FIELDS: (keyof CustomerRow)[] = ["name", "phone", "phoneLabel", "address"];
const EMPTY_FORM: FormData = { name: "", phone: "", address: "", notes: "" };
const brDate = (iso?: string) => (iso ? iso.split("-").reverse().join("/") : "—");

export function Customers() {
  const customersQuery = useCustomersQuery();
  const ordersQuery = useOrdersQuery();
  const { save, remove, isBusy } = useEntityMutations<Customer>(Endpoints.customers, queryKeys.customers);
  const toast = useToastContext();
  const formModal = useModal();
  const historyModal = useModal();
  const confirmDelete = useModal();

  const [editingItem, setEditingItem] = useState<Customer | null>(null);
  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [historyOf, setHistoryOf] = useState<CustomerRow | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const today = toISODate(new Date());
  const customers = useMemo(() => customersQuery.data ?? [], [customersQuery.data]);
  const orders = useMemo(() => ordersQuery.data ?? [], [ordersQuery.data]);

  const rows: CustomerRow[] = useMemo(
    () => {
      const savedIds = new Set(customers.map(c => c.id));
      return customers.map(c => ({ ...c, ...customerHistory(c, orders, today, savedIds), phoneLabel: formatPhone(c.phone) }));
    },
    [customers, orders, today]
  );
  // Names from orders that are not saved customers yet
  const unsaved = useMemo(
    () => customerSuggestions(customers, orders).filter(s => !s.customerId),
    [customers, orders]
  );

  const { searchTerm, setSearchTerm, filteredData } = useSearch(rows, SEARCH_FIELDS);
  const { data, sortColumn, sortDirection, handleSort } = useColumnSort<CustomerRow>(filteredData);
  const { paginatedData, currentPage, pageSize, totalPages, totalItems, goToPage, setPageSize, canGoNext, canGoPrevious } =
    usePagination(data, { initialPageSize: 10, storageKey: "customers.pageSize", resetKey: searchTerm });

  function openForm(customer: Customer | null, prefill?: Partial<FormData>) {
    setEditingItem(customer);
    setForm(customer
      ? { name: customer.name, phone: customer.phone ?? "", address: customer.address ?? "", notes: customer.notes ?? "" }
      : { ...EMPTY_FORM, ...prefill });
    formModal.open();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const name = form.name.trim();
    if (!name) {
      toast.error("Informe o nome do cliente.");
      return;
    }
    if (hasDuplicateName(customers, name, editingItem?.id)) {
      toast.error("Já existe um cliente com este nome.");
      return;
    }
    try {
      await save.mutateAsync({
        id: editingItem?.id,
        data: {
          name,
          phone: form.phone.trim() || undefined,
          address: form.address.trim() || undefined,
          notes: form.notes.trim() || undefined,
        },
      });
      toast.success(editingItem ? "Cliente atualizado com sucesso!" : "Cliente salvo com sucesso!");
      formModal.close();
    } catch (err) {
      console.error(err);
      toast.error("Erro ao salvar o cliente. Tente novamente.");
    }
  }

  async function handleConfirmDelete() {
    if (!selectedId) return;
    try {
      await remove.mutateAsync(selectedId);
      toast.success("Cliente removido. Os pedidos continuam registrados.");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao remover o cliente. Tente novamente.");
    } finally {
      confirmDelete.close();
      setSelectedId(null);
    }
  }

  function openHistory(row: CustomerRow) {
    setHistoryOf(row);
    historyModal.open();
  }

  const isLoading = customersQuery.isPending || ordersQuery.isPending;
  const error = customersQuery.error ?? ordersQuery.error;

  function renderTable() {
    if (customers.length === 0) return <Page.EmptyState>Nenhum cliente salvo ainda.</Page.EmptyState>;
    return (
      <Table.EntityTable
        data={paginatedData}
        columns={[
          {
            key: "name",
            label: "Nome",
            render: (c) => (
              <>
                {c.name}
                {c.notes && <> <Badge variant="info" size="small" title={c.notes}>obs.</Badge></>}
              </>
            ),
          },
          {
            key: "phoneLabel",
            label: "Telefone",
            render: (c) => (c.phone ? <WhatsAppLink phone={c.phone} name={c.name} showNumber /> : "—"),
          },
          { key: "address", label: "Endereço", render: (c) => c.address ?? "—" },
          { key: "count", label: "Pedidos" },
          { key: "totalSpent", label: "Total gasto", render: (c) => `R$ ${formatPrice(c.totalSpent)}` },
          {
            key: "lastOrderDate",
            label: "Último pedido",
            render: (c) => (
              <>
                {brDate(c.lastOrderDate)}
                {c.nextOrderDate && <> <Badge variant="primary" size="small" title="Próximo pedido agendado">próx. {brDate(c.nextOrderDate)}</Badge></>}
              </>
            ),
          },
          {
            key: "orders",
            label: "Histórico",
            sortable: false,
            render: (c) => (
              <Button variant="ghost" onClick={() => openHistory(c)} disabled={c.orders.length === 0} aria-label={`Histórico de ${c.name}`}>
                <RiHistoryLine size={18} />
              </Button>
            ),
          },
        ]}
        sortColumn={sortColumn}
        sortDirection={sortDirection}
        onSort={handleSort}
        renderActions={(c) => (
          <Actions
            handleEdit={() => openForm(c)}
            handleDelete={() => { setSelectedId(c.id!); confirmDelete.open(); }}
          />
        )}
        pagination={{ currentPage, totalPages, totalItems, pageSize, onPageChange: goToPage, onPageSizeChange: setPageSize, canGoPrevious, canGoNext }}
      />
    );
  }

  return (
    <Page.PageContainer>
      <Page.PageHeader>
        <Page.PageTitle>Clientes</Page.PageTitle>
        <Page.PageActions>
          <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Buscar por nome, telefone ou endereço." />
          <Button variant="primary" onClick={() => openForm(null)}>
            <RiMenuUnfold3Line size={20} />
            Adicionar Cliente
          </Button>
        </Page.PageActions>
      </Page.PageHeader>

      {isLoading ? (
        <Loading />
      ) : error ? (
        <Page.EmptyState>Erro ao carregar os clientes. Recarregue a página.</Page.EmptyState>
      ) : (
        <>
          {renderTable()}

          {unsaved.length > 0 && (
            <Unsaved aria-label="Clientes de pedidos não salvos">
              <h2>Clientes de pedidos ainda não salvos</h2>
              <ul>
                {unsaved.map(s => (
                  <li key={s.name}>
                    <span>{s.name}</span>
                    <WhatsAppLink phone={s.phone} name={s.name} showNumber />
                    <Button variant="secondary" onClick={() => openForm(null, { name: s.name, phone: s.phone ?? "", address: s.address ?? "" })}>
                      <RiUserAddLine size={16} />
                      Salvar
                    </Button>
                  </li>
                ))}
              </ul>
            </Unsaved>
          )}
        </>
      )}

      <Modal
        isOpen={formModal.isOpen}
        onClose={formModal.close}
        title={editingItem ? "Editar Cliente" : "Adicionar Cliente"}
        size="small"
        footer={
          <FormActions noDivider>
            <Button type="button" variant="secondary" onClick={formModal.close}>Cancelar</Button>
            <Button type="submit" form="customer-form" variant="primary" disabled={isBusy}>
              {editingItem ? "Salvar Alterações" : "Salvar Cliente"}
            </Button>
          </FormActions>
        }
      >
        <form id="customer-form" onSubmit={handleSubmit}>
          <FormGroup>
            <Label htmlFor="customer-name" required>Nome</Label>
            <Input id="customer-name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} fullWidth />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="customer-phone">Telefone / WhatsApp</Label>
            <Input id="customer-phone" type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="(11) 98765-4321" fullWidth />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="customer-address">Endereço</Label>
            <Input id="customer-address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} fullWidth />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="customer-notes">Observações</Label>
            <TextArea id="customer-notes" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Preferências, alergias..." />
          </FormGroup>
        </form>
      </Modal>

      <Modal isOpen={historyModal.isOpen} onClose={historyModal.close} title={historyOf ? `Pedidos de ${historyOf.name}` : "Pedidos"} size="medium">
        {historyOf && (
          <>
            <p>
              {historyOf.count} {historyOf.count === 1 ? "pedido" : "pedidos"} · total R$ {formatPrice(historyOf.totalSpent)}
            </p>
            <HistoryList aria-label="Histórico de pedidos">
              {historyOf.orders.map(order => (
                <li key={order.id}>
                  <strong>{formatDayLabel(order.dueDate)}</strong>
                  <span>{order.items.map(i => `${i.quantity}× ${i.description}`).join(", ")}</span>
                  <span>R$ {formatPrice(orderTotals(order).total)}</span>
                  <Badge variant={order.status === "cancelled" ? "neutral" : order.status === "delivered" ? "success" : "warning"} size="small">
                    {STATUS_LABELS[order.status]}
                  </Badge>
                  {!order.paid && order.status !== "cancelled" && <Badge variant="error" size="small">A receber</Badge>}
                </li>
              ))}
            </HistoryList>
          </>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={confirmDelete.isOpen}
        title="Remover Cliente"
        message="Remover este cliente? Os pedidos dele continuam registrados."
        confirmText="Remover"
        cancelText="Cancelar"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={confirmDelete.close}
      />
    </Page.PageContainer>
  );
}
