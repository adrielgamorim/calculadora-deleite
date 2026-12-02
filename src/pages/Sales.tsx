import { useMemo, useState } from "react";
import styled from "styled-components";
import { RiMenuUnfold3Line, RiFileExcel2Line, RiCalendarLine, RiListUnordered } from "react-icons/ri";
import type { Customer } from "@models/Customer";
import type { Order, OrderStatus } from "@models/Order";
import { Endpoints } from "@data/Endpoints";
import { Button } from "@components/atoms/Button";
import { Badge } from "@components/atoms/Badge";
import { Input } from "@components/atoms/Input";
import { Select } from "@components/atoms/Select";
import { Actions } from "@components/Actions";
import { ConfirmDialog } from "@components/ConfirmDialog";
import { Loading } from "@components/Loading";
import { Modal } from "@components/Modal";
import { OrderForm } from "@components/OrderForm";
import { SearchBar } from "@components/SearchBar";
import { WhatsAppLink } from "@components/WhatsAppLink";
import { FormActions } from "@components/form/FormActions";
import { useModal } from "@hooks/useModal";
import { useToastContext } from "@hooks/useToastContext";
import { useColumnSort } from "@hooks/useColumnSort";
import { usePagination } from "@hooks/usePagination";
import { queryKeys, useCatalog, useCustomersQuery, useEntityMutations, useOrdersQuery } from "@hooks/useCatalog";
import {
  FULFILLMENT_LABELS,
  STATUS_LABELS,
  addDays,
  emptyOrder,
  filterOrders,
  formatDayLabel,
  orderTotals,
  serializeOrder,
  toISODate,
  upcomingDeliveries,
  validateOrder,
  withDefaultMarketplaceFee,
  type OrderFilters,
} from "@domain/orders";
import { formatPrice } from "@domain/pricing";
import { ordersCsv } from "@domain/salesStats";
import { helpers } from "@helpers/helpers";
import { OrdersCalendar } from "@components/OrdersCalendar";
import * as Table from "@components/table";
import * as Page from "@components/PageLayout.styled";

const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.spacing.sm};
  align-items: center;
  margin-bottom: ${props => props.theme.spacing.md};
`;

const Summary = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.spacing.lg};
  margin-bottom: ${props => props.theme.spacing.md};
  font-size: ${props => props.theme.typography.fontSize.sm};

  strong { font-size: ${props => props.theme.typography.fontSize.lg}; display: block; }
`;

const Upcoming = styled.section`
  margin-bottom: ${props => props.theme.spacing.lg};
  padding: ${props => props.theme.spacing.md};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 8px;
  background: ${props => props.theme.colors.surface};

  h2 { margin: 0 0 ${props => props.theme.spacing.sm}; font-size: ${props => props.theme.typography.fontSize.lg}; }
  h3 { margin: ${props => props.theme.spacing.sm} 0 ${props => props.theme.spacing.xs}; font-size: ${props => props.theme.typography.fontSize.base}; }
  ul { list-style: none; margin: 0; padding: 0; }
  li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: ${props => props.theme.spacing.sm};
    padding: ${props => props.theme.spacing.xs} 0;
    border-top: 1px dashed ${props => props.theme.colors.border};
  }
`;

const Muted = styled.span`
  opacity: 0.75;
`;

type Period = "upcoming" | "this_month" | "last_month" | "all" | "custom";

type OrderRow = Order & { total: number; profit: number; hasUnknownCost: boolean; itemsSummary: string; due: string };

function itemsSummary(order: Order): string {
  return order.items.map(item => `${item.quantity}× ${item.description}`).join(", ");
}

function periodRange(period: Period, today: string, custom: { from: string; to: string }): Pick<OrderFilters, "from" | "to"> {
  const [y, m] = today.split("-").map(Number);
  switch (period) {
    case "upcoming":
      return { from: today, to: addDays(today, 30) };
    case "this_month":
      return { from: toISODate(new Date(y, m - 1, 1)), to: toISODate(new Date(y, m, 0)) };
    case "last_month":
      return { from: toISODate(new Date(y, m - 2, 1)), to: toISODate(new Date(y, m - 1, 0)) };
    case "custom":
      return { from: custom.from || undefined, to: custom.to || undefined };
    default:
      return {};
  }
}

function dayHeading(date: string, today: string, overdue: boolean): string {
  if (overdue) return "Atrasados";
  if (date === today) return `Hoje (${formatDayLabel(date)})`;
  if (date === addDays(today, 1)) return `Amanhã (${formatDayLabel(date)})`;
  return formatDayLabel(date);
}

const EMPTY_CUSTOMERS: Customer[] = [];
const UNKNOWN_COST_HINT = "Há itens sem custo informado; o lucro está superestimado.";

type FormMode = { kind: "add"; dueDate?: string } | { kind: "edit"; order: Order } | { kind: "duplicate"; source: Order };
type View = "list" | "calendar";

export function Sales() {
  const today = toISODate(new Date());
  const catalog = useCatalog();
  const ordersQuery = useOrdersQuery();
  const customersQuery = useCustomersQuery();
  const ifoodTax = catalog.config.ifoodTax;
  const orders = useMemo(() => withDefaultMarketplaceFee(ordersQuery.data ?? [], ifoodTax), [ordersQuery.data, ifoodTax]);
  const customers = customersQuery.data ?? EMPTY_CUSTOMERS;
  const orderMutations = useEntityMutations<Order>(Endpoints.orders, queryKeys.orders);
  const customerMutations = useEntityMutations<Customer>(Endpoints.customers, queryKeys.customers);
  const toast = useToastContext();
  const formModal = useModal();
  const confirmDelete = useModal();

  const [period, setPeriod] = useState<Period>("this_month");
  const [custom, setCustom] = useState({ from: "", to: "" });
  const [status, setStatus] = useState<OrderStatus | "all">("all");
  const [paid, setPaid] = useState<"all" | "paid" | "unpaid">("all");
  const [search, setSearch] = useState("");
  const [formMode, setFormMode] = useState<FormMode>({ kind: "add" });
  const [formKey, setFormKey] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [view, setView] = useState<View>("list");
  const [calendarMonth, setCalendarMonth] = useState(() => today.slice(0, 7));

  const filtered = useMemo(
    () => filterOrders(orders, { ...periodRange(period, today, custom), status, paid, search }),
    [orders, period, today, custom, status, paid, search]
  );
  // The calendar has its own month navigation: same filters, without the period
  const calendarOrders = useMemo(() => filterOrders(orders, { status, paid, search }), [orders, status, paid, search]);
  const rows: OrderRow[] = useMemo(
    () => filtered.map(order => {
      const totals = orderTotals(order);
      return { ...order, total: totals.total, profit: totals.profit, hasUnknownCost: totals.hasUnknownCost, itemsSummary: itemsSummary(order), due: `${order.dueDate} ${order.dueTime ?? ""}` };
    }),
    [filtered]
  );
  const summary = useMemo(() => {
    const active = rows.filter(r => r.status !== "cancelled");
    return {
      count: active.length,
      revenue: active.reduce((t, r) => t + r.total, 0),
      profit: active.reduce((t, r) => t + r.profit, 0),
      hasUnknownCost: active.some(r => r.hasUnknownCost),
      receivable: active.filter(r => !r.paid).reduce((t, r) => t + r.total, 0),
    };
  }, [rows]);
  const upcoming = useMemo(() => upcomingDeliveries(orders, today, 7), [orders, today]);

  const { data, sortColumn, sortDirection, handleSort } = useColumnSort<OrderRow>(rows);
  const { paginatedData, currentPage, pageSize, totalPages, totalItems, goToPage, setPageSize, canGoNext, canGoPrevious } =
    usePagination(data, { initialPageSize: 10, storageKey: "sales.pageSize", resetKey: JSON.stringify([period, custom, status, paid, search]) });

  function openForm(mode: FormMode) {
    setFormMode(mode);
    setFormKey(k => k + 1);
    formModal.open();
  }

  const initialValues: Order =
    formMode.kind === "edit" ? formMode.order
    : formMode.kind === "duplicate"
      ? { ...formMode.source, id: undefined, orderDate: today, dueDate: today, dueTime: undefined, status: "pending", paid: false, createdAt: undefined, marketplaceFee: undefined }
      : { ...emptyOrder(today), dueDate: formMode.dueDate ?? today };
  const editingId = formMode.kind === "edit" ? formMode.order.id : undefined;

  async function handleSubmit(order: Order, saveCustomer: boolean) {
    const errors = validateOrder(order);
    if (errors.length > 0) {
      errors.forEach(message => toast.error(message));
      return;
    }

    try {
      let customerId = order.customerId;
      if (saveCustomer) {
        customerId = await customerMutations.save.mutateAsync({
          data: { name: order.name, phone: order.customerPhone, address: order.address },
        });
      }
      const data = serializeOrder({ ...order, customerId, createdAt: order.createdAt ?? new Date().toISOString() }) as Order;
      await orderMutations.save.mutateAsync({ id: editingId, data });
      toast.success(editingId ? "Pedido atualizado com sucesso!" : "Pedido registrado com sucesso!");
      formModal.close();
    } catch (err) {
      console.error(err);
      toast.error("Erro ao salvar o pedido. Tente novamente.");
    }
  }

  async function quickUpdate(order: Order, changes: Partial<Order>, message: string) {
    try {
      await orderMutations.patch.mutateAsync({ id: order.id!, data: changes });
      toast.success(message);
    } catch (err) {
      console.error(err);
      toast.error("Erro ao atualizar o pedido. Tente novamente.");
    }
  }

  async function handleConfirmDelete() {
    if (!selectedId) return;
    try {
      await orderMutations.remove.mutateAsync(selectedId);
      toast.success("Pedido removido com sucesso!");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao remover o pedido. Tente novamente.");
    } finally {
      confirmDelete.close();
      setSelectedId(null);
    }
  }

  const isLoading = catalog.isLoading || ordersQuery.isPending || customersQuery.isPending;
  const error = catalog.error ?? ordersQuery.error ?? customersQuery.error;

  function renderUpcoming() {
    if (upcoming.length === 0) return <Muted>Nenhuma entrega pendente nos próximos 7 dias.</Muted>;
    return upcoming.map(group => (
      <div key={group.overdue ? "overdue" : group.date}>
        <h3>{dayHeading(group.date, today, group.overdue)}</h3>
        <ul>
          {group.orders.map(order => (
            <li key={order.id}>
              {group.overdue && <Badge variant="error" size="small">{formatDayLabel(order.dueDate)}</Badge>}
              {order.dueTime && <strong>{order.dueTime}</strong>}
              <span>{order.name}</span>
              <WhatsAppLink
                phone={order.customerPhone}
                name={order.name}
                message={`Olá, ${order.name}! Sobre a sua encomenda para ${formatDayLabel(order.dueDate)}:`}
              />
              <Muted>{itemsSummary(order)}</Muted>
              <Badge variant="neutral" size="small">{FULFILLMENT_LABELS[order.fulfillment]}</Badge>
              <span>R$ {formatPrice(orderTotals(order).total)}</span>
              {!order.paid && <Badge variant="warning" size="small">A receber</Badge>}
              <Button
                variant="secondary"
                onClick={() => void quickUpdate(order, { status: "delivered" }, "Pedido marcado como entregue!")}
                disabled={orderMutations.isBusy}
              >
                Marcar entregue
              </Button>
            </li>
          ))}
        </ul>
      </div>
    ));
  }

  function renderTable() {
    if (rows.length === 0) return <Page.EmptyState>Nenhum pedido encontrado neste filtro.</Page.EmptyState>;
    return (
      <Table.EntityTable
        data={paginatedData}
        columns={[
          {
            key: 'due',
            label: 'Entrega',
            render: (o) => `${o.dueDate.split("-").reverse().join("/")}${o.dueTime ? ` ${o.dueTime}` : ""}`,
          },
          {
            key: 'name',
            label: 'Cliente',
            render: (o) => (
              <>
                {o.name} <WhatsAppLink phone={o.customerPhone} name={o.name} />
              </>
            ),
          },
          { key: 'itemsSummary', label: 'Itens', sortable: false },
          { key: 'total', label: 'Total', render: (o) => `R$ ${formatPrice(o.total)}` },
          {
            key: 'profit',
            label: 'Lucro',
            render: (o) => o.hasUnknownCost
              ? <span title={UNKNOWN_COST_HINT}>R$ {formatPrice(o.profit)}*</span>
              : `R$ ${formatPrice(o.profit)}`,
          },
          {
            key: 'status',
            label: 'Situação',
            render: (o) => (
              <Select
                aria-label={`Situação do pedido de ${o.name}`}
                value={o.status}
                onChange={e => void quickUpdate(o, { status: e.target.value as OrderStatus }, "Situação atualizada!")}
              >
                {Object.entries(STATUS_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </Select>
            ),
          },
          {
            key: 'paid',
            label: 'Pago',
            render: (o) => (
              <input
                type="checkbox"
                aria-label={`Pedido de ${o.name} pago`}
                checked={o.paid}
                onChange={e => void quickUpdate(o, { paid: e.target.checked }, e.target.checked ? "Pedido marcado como pago!" : "Pedido marcado como não pago.")}
              />
            ),
          },
        ]}
        sortColumn={sortColumn}
        sortDirection={sortDirection}
        onSort={handleSort}
        renderActions={(o) => (
          <Actions
            handleEdit={() => openForm({ kind: "edit", order: o })}
            handleDuplicate={() => openForm({ kind: "duplicate", source: o })}
            handleDelete={() => { setSelectedId(o.id!); confirmDelete.open(); }}
          />
        )}
        pagination={{ currentPage, totalPages, totalItems, pageSize, onPageChange: goToPage, onPageSizeChange: setPageSize, canGoPrevious, canGoNext }}
      />
    );
  }

  const title = formMode.kind === "edit" ? "Editar Pedido" : formMode.kind === "duplicate" ? "Duplicar Pedido" : "Novo Pedido";

  return (
    <Page.PageContainer>
      <Page.PageHeader>
        <Page.PageTitle>Vendas</Page.PageTitle>
        <Page.PageActions>
          <SearchBar value={search} onChange={setSearch} placeholder="Buscar cliente, telefone ou item." />
          <Button
            variant="secondary"
            onClick={() => setView(v => (v === "list" ? "calendar" : "list"))}
            disabled={isLoading || !!error}
          >
            {view === "list" ? <RiCalendarLine size={18} /> : <RiListUnordered size={18} />}
            {view === "list" ? "Calendário" : "Lista"}
          </Button>
          <Button
            variant="secondary"
            onClick={() => helpers.downloadTextFile(`vendas-${today}.csv`, ordersCsv(data), "text/csv;charset=utf-8")}
            disabled={view !== "list" || rows.length === 0}
            title="Exporta os pedidos do filtro atual"
          >
            <RiFileExcel2Line size={18} />
            Exportar CSV
          </Button>
          <Button variant="primary" onClick={() => openForm({ kind: "add" })} disabled={isLoading || !!error}>
            <RiMenuUnfold3Line size={20} />
            Novo Pedido
          </Button>
        </Page.PageActions>
      </Page.PageHeader>

      {isLoading ? (
        <Loading />
      ) : error ? (
        <Page.EmptyState>Erro ao carregar as vendas. Recarregue a página.</Page.EmptyState>
      ) : (
        <>
          <Upcoming aria-label="Próximas entregas">
            <h2>Próximas entregas</h2>
            {renderUpcoming()}
          </Upcoming>

          <Filters>
            {view === "list" && (
              <Select aria-label="Período" value={period} onChange={e => setPeriod(e.target.value as Period)}>
                <option value="this_month">Este mês</option>
                <option value="last_month">Mês passado</option>
                <option value="upcoming">Próximos 30 dias</option>
                <option value="all">Todos</option>
                <option value="custom">Personalizado</option>
              </Select>
            )}
            {view === "list" && period === "custom" && (
              <>
                <Input type="date" aria-label="De" value={custom.from} onChange={e => setCustom({ ...custom, from: e.target.value })} />
                <Input type="date" aria-label="Até" value={custom.to} onChange={e => setCustom({ ...custom, to: e.target.value })} />
              </>
            )}
            <Select aria-label="Filtrar situação" value={status} onChange={e => setStatus(e.target.value as OrderStatus | "all")}>
              <option value="all">Todas as situações</option>
              {Object.entries(STATUS_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </Select>
            <Select aria-label="Filtrar pagamento" value={paid} onChange={e => setPaid(e.target.value as "all" | "paid" | "unpaid")}>
              <option value="all">Pagos e a receber</option>
              <option value="paid">Pagos</option>
              <option value="unpaid">A receber</option>
            </Select>
          </Filters>

          {view === "calendar" ? (
            <OrdersCalendar
              orders={calendarOrders}
              month={calendarMonth}
              today={today}
              onMonthChange={setCalendarMonth}
              onSelectOrder={order => openForm({ kind: "edit", order })}
              onSelectDay={date => openForm({ kind: "add", dueDate: date })}
            />
          ) : (
            <>
              <Summary aria-label="Resumo do período">
                <div>Pedidos<strong>{summary.count}</strong></div>
                <div>Faturamento<strong>R$ {formatPrice(summary.revenue)}</strong></div>
                <div title={summary.hasUnknownCost ? UNKNOWN_COST_HINT : undefined}>
                  Lucro estimado{summary.hasUnknownCost ? "*" : ""}<strong>R$ {formatPrice(summary.profit)}</strong>
                </div>
                <div>A receber<strong>R$ {formatPrice(summary.receivable)}</strong></div>
              </Summary>

              {renderTable()}
            </>
          )}
        </>
      )}

      <Modal
        isOpen={formModal.isOpen}
        onClose={formModal.close}
        title={title}
        size="large"
        footer={
          <FormActions noDivider>
            <Button type="button" variant="secondary" onClick={formModal.close}>Cancelar</Button>
            <Button type="submit" form="order-form" variant="primary" disabled={orderMutations.isBusy || customerMutations.isBusy}>
              {formMode.kind === "edit" ? "Salvar Alterações" : "Salvar Pedido"}
            </Button>
          </FormActions>
        }
      >
        <OrderForm
          key={formKey}
          initialValues={initialValues}
          isEditing={formMode.kind === "edit"}
          cakes={catalog.cakes}
          bundles={catalog.bundles}
          sizesById={catalog.sizesById}
          config={catalog.config}
          customers={customers}
          orders={orders}
          onSubmit={handleSubmit}
        />
      </Modal>

      <ConfirmDialog
        isOpen={confirmDelete.isOpen}
        title="Remover Pedido"
        message="Tem certeza que deseja remover este pedido? Para manter o histórico, prefira marcá-lo como Cancelado."
        confirmText="Remover"
        cancelText="Cancelar"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={confirmDelete.close}
      />
    </Page.PageContainer>
  );
}
