import { useMemo, useState } from "react";
import styled from "styled-components";
import { RiAddLine, RiDeleteBinLine } from "react-icons/ri";
import type { Bundle } from "@models/Bundle";
import type { Cake } from "@models/Cake";
import type { Config } from "@models/Config";
import type { Customer } from "@models/Customer";
import type { Fulfillment, Order, OrderChannel, OrderItem, OrderItemKind, OrderStatus, PaymentMethod } from "@models/Order";
import type { Size } from "@models/Size";
import { helpers } from "@helpers/helpers";
import { Button } from "@components/atoms/Button";
import { Input } from "@components/atoms/Input";
import { Select } from "@components/atoms/Select";
import { FormGroup } from "@components/form/FormGroup";
import { HelperText } from "@components/form/FormText";
import { Label } from "@components/form/Label";
import { WhatsAppLink } from "@components/WhatsAppLink";
import {
  CHANNEL_LABELS,
  FULFILLMENT_LABELS,
  ITEM_KIND_LABELS,
  PAYMENT_LABELS,
  STATUS_LABELS,
  customerSuggestions,
  findCustomer,
  orderTotals,
  suggestBundleItem,
  suggestCakeItem,
  suggestSliceItem,
} from "@domain/orders";
import { normalizeName } from "@domain/catalog";
import { formatPrice } from "@domain/pricing";

const Row = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: ${props => props.theme.spacing.md};
`;

const ItemCard = styled.div`
  display: grid;
  grid-template-columns: 120px minmax(160px, 2fr) 80px 110px 110px auto;
  gap: ${props => props.theme.spacing.sm};
  align-items: end;
  padding: ${props => props.theme.spacing.sm};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 8px;
  margin-bottom: ${props => props.theme.spacing.sm};

  @media (max-width: 720px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: ${props => props.theme.typography.fontSize.sm};
`;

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

const Totals = styled.dl`
  display: grid;
  grid-template-columns: auto auto;
  justify-content: end;
  gap: 2px ${props => props.theme.spacing.lg};
  margin: ${props => props.theme.spacing.md} 0 0;

  dt { text-align: right; }
  dd { margin: 0; text-align: right; font-weight: 600; }
`;

const Inline = styled.label`
  display: inline-flex;
  align-items: center;
  gap: ${props => props.theme.spacing.xs};
`;

type ItemDraft = {
  key: number;
  kind: OrderItemKind;
  refId: string;
  description: string;
  quantity: string;
  unitPrice: string;
  unitCost: string;
};

const toText = (value: number | undefined) => (value === undefined ? "" : String(Math.round(value * 100) / 100).replace(".", ","));
const toNumberOr = (value: string, fallback: number) => {
  const n = helpers.parseDecimal(value.trim() || "x");
  return Number.isFinite(n) ? n : fallback;
};

let nextKey = 1;
function itemDraft(item?: OrderItem): ItemDraft {
  return {
    key: nextKey++,
    kind: item?.kind ?? "cake",
    refId: item?.refId ?? "",
    description: item?.description ?? "",
    quantity: String(item?.quantity ?? 1),
    unitPrice: toText(item?.unitPrice),
    unitCost: toText(item?.unitCost),
  };
}

function toItem(draft: ItemDraft): OrderItem {
  return {
    kind: draft.kind,
    // Changing the kind clears refId; otherwise it is kept, so an item of a kind this version
    // does not know (shown as "Outro") is saved back with its link to the cake/bundle
    refId: draft.refId || undefined,
    description: draft.description,
    quantity: toNumberOr(draft.quantity, 0),
    unitPrice: toNumberOr(draft.unitPrice, NaN),
    unitCost: draft.unitCost.trim() ? toNumberOr(draft.unitCost, NaN) : undefined,
  };
}

interface OrderFormProps {
  /** Order being edited or duplicated. Remount (key) to reset. */
  initialValues: Order;
  isEditing: boolean;
  cakes: Cake[];
  bundles: Bundle[];
  sizesById: Map<string, Size>;
  config: Config;
  customers: Customer[];
  orders: Order[];
  /** `saveCustomer`: the user asked to save a new customer */
  onSubmit: (order: Order, saveCustomer: boolean) => Promise<void>;
}

export function OrderForm({ initialValues, isEditing, cakes, bundles, sizesById, config, customers, orders, onSubmit }: OrderFormProps) {
  const [name, setName] = useState(initialValues.name);
  const [phone, setPhone] = useState(initialValues.customerPhone ?? "");
  // Values filled automatically from a matching customer (replaced if the name changes)
  const [autoFilled, setAutoFilled] = useState({ phone: "", address: "" });
  const [saveCustomer, setSaveCustomer] = useState(false);
  const [channel, setChannel] = useState<OrderChannel>(initialValues.channel);
  const [orderDate, setOrderDate] = useState(initialValues.orderDate);
  const [dueDate, setDueDate] = useState(initialValues.dueDate);
  const [dueTime, setDueTime] = useState(initialValues.dueTime ?? "");
  const [fulfillment, setFulfillment] = useState<Fulfillment>(initialValues.fulfillment);
  const [address, setAddress] = useState(initialValues.address ?? "");
  const [deliveryFee, setDeliveryFee] = useState(toText(initialValues.deliveryFee || undefined));
  const [discount, setDiscount] = useState(toText(initialValues.discount || undefined));
  const [status, setStatus] = useState<OrderStatus>(initialValues.status);
  const [paid, setPaid] = useState(initialValues.paid);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | "">(initialValues.paymentMethod ?? "");
  const [notes, setNotes] = useState(initialValues.notes ?? "");
  const [items, setItems] = useState<ItemDraft[]>(() =>
    initialValues.items.length ? initialValues.items.map(itemDraft) : [itemDraft()]
  );

  const suggestions = useMemo(() => customerSuggestions(customers, orders), [customers, orders]);
  const savedCustomer = findCustomer(customers, name);
  const isNewCustomer = name.trim().length > 0 && !savedCustomer;

  const cakeOptions = useMemo(
    () => cakes
      .flatMap(cake => {
        const size = sizesById.get(cake.frame);
        return size ? [{ cake, size, label: `${cake.name} - ${size.name}` }] : [];
      })
      .sort((a, b) => a.label.localeCompare(b.label, "pt-BR")),
    [cakes, sizesById]
  );
  const bundleOptions = useMemo(
    () => [...bundles].sort((a, b) => a.name.localeCompare(b.name, "pt-BR")),
    [bundles]
  );

  function handleNameChange(value: string) {
    setName(value);
    // A known customer fills phone/address only when they are empty or were filled by a
    // previous match (e.g. "Ana" while typing "Ana Paula"); values typed by the user stay.
    const match = suggestions.find(s => normalizeName(s.name) === normalizeName(value));
    const canFillPhone = !phone || phone === autoFilled.phone;
    const canFillAddress = !address || address === autoFilled.address;
    const nextPhone = canFillPhone ? match?.phone ?? "" : phone;
    const nextAddress = canFillAddress ? match?.address ?? "" : address;
    if (canFillPhone) setPhone(nextPhone);
    if (canFillAddress) setAddress(nextAddress);
    setAutoFilled({ phone: canFillPhone ? nextPhone : autoFilled.phone, address: canFillAddress ? nextAddress : autoFilled.address });
  }

  function updateItem(key: number, changes: Partial<ItemDraft>) {
    setItems(prev => prev.map(item => (item.key === key ? { ...item, ...changes } : item)));
  }

  function suggestItem(kind: OrderItemKind, refId: string, forChannel: OrderChannel): OrderItem | null {
    if (kind === "cake" || kind === "slice") {
      const option = cakeOptions.find(o => o.cake.id === refId);
      if (!option) return null;
      return (kind === "cake" ? suggestCakeItem : suggestSliceItem)(option.cake, option.size, config, forChannel);
    }
    if (kind === "bundle") {
      const bundle = bundles.find(b => b.id === refId);
      return bundle ? suggestBundleItem(bundle, config, forChannel) : null;
    }
    return null;
  }

  /** Re-prices cake/bundle items still at the suggested price (prices edited by the user stay). */
  function handleChannelChange(next: OrderChannel) {
    setItems(prev => prev.map(draft => {
      const current = suggestItem(draft.kind, draft.refId, channel);
      const updated = suggestItem(draft.kind, draft.refId, next);
      return current && updated && draft.unitPrice === toText(current.unitPrice)
        ? { ...draft, unitPrice: toText(updated.unitPrice) }
        : draft;
    }));
    setChannel(next);
  }

  /** Selecting a cake/bundle fills description, price and cost from the calculator. */
  function selectRef(draft: ItemDraft, refId: string) {
    const suggested = suggestItem(draft.kind, refId, channel);
    updateItem(draft.key, suggested
      ? { refId, description: suggested.description, unitPrice: toText(suggested.unitPrice), unitCost: toText(suggested.unitCost) }
      : { refId });
  }

  const parsedItems = items.map(toItem);
  // iFood commission: keep the one saved with the order, otherwise the current config
  const marketplaceFee = channel === "ifood"
    ? (initialValues.channel === "ifood" && initialValues.marketplaceFee !== undefined ? initialValues.marketplaceFee : config.ifoodTax)
    : undefined;
  const totals = orderTotals({
    items: parsedItems.map(i => ({ ...i, unitPrice: Number.isFinite(i.unitPrice) ? i.unitPrice : 0 })),
    deliveryFee: fulfillment === "delivery" ? toNumberOr(deliveryFee, 0) : 0,
    discount: toNumberOr(discount, 0),
    marketplaceFee,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSubmit(
      {
        ...initialValues,
        name: name.trim(),
        customerPhone: phone.trim() || undefined,
        customerId: savedCustomer?.id ?? (normalizeName(name) === normalizeName(initialValues.name) ? initialValues.customerId : undefined),
        items: parsedItems,
        channel,
        marketplaceFee,
        orderDate,
        dueDate,
        dueTime: dueTime || undefined,
        fulfillment,
        address: fulfillment === "delivery" ? address.trim() : undefined,
        // Empty money fields mean 0; invalid text becomes NaN and is reported by validateOrder
        deliveryFee: fulfillment === "delivery" ? toNumberOr(deliveryFee || "0", NaN) : 0,
        discount: toNumberOr(discount || "0", NaN),
        status,
        paid,
        paymentMethod: paymentMethod || undefined,
        notes: notes.trim() || undefined,
      },
      isNewCustomer && saveCustomer
    );
  }

  return (
    <form id="order-form" onSubmit={handleSubmit}>
      <Row>
        <FormGroup>
          <Label htmlFor="order-customer" required>Cliente</Label>
          <Input id="order-customer" list="order-customers" value={name} onChange={e => handleNameChange(e.target.value)} autoComplete="off" fullWidth />
          <datalist id="order-customers">
            {suggestions.map(s => <option key={s.name} value={s.name} />)}
          </datalist>
          {isNewCustomer && (
            <Inline>
              <input type="checkbox" checked={saveCustomer} onChange={e => setSaveCustomer(e.target.checked)} />
              Salvar como cliente
            </Inline>
          )}
        </FormGroup>
        <FormGroup>
          <Label htmlFor="order-phone">Telefone / WhatsApp</Label>
          <Input id="order-phone" type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="(11) 98765-4321" fullWidth />
          {phone && (
            <HelperText>
              <WhatsAppLink phone={phone} name={name} showNumber />
            </HelperText>
          )}
        </FormGroup>
        <FormGroup>
          <Label htmlFor="order-channel">Canal</Label>
          <Select id="order-channel" value={channel} onChange={e => handleChannelChange(e.target.value as OrderChannel)}>
            {Object.entries(CHANNEL_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </Select>
        </FormGroup>
      </Row>

      <Row>
        <FormGroup>
          <Label htmlFor="order-date">Data do pedido</Label>
          <Input id="order-date" type="date" value={orderDate} onChange={e => setOrderDate(e.target.value)} />
        </FormGroup>
        <FormGroup>
          <Label htmlFor="order-due" required>Entrega / retirada</Label>
          <Input id="order-due" type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
        </FormGroup>
        <FormGroup>
          <Label htmlFor="order-time">Horário</Label>
          <Input id="order-time" type="time" value={dueTime} onChange={e => setDueTime(e.target.value)} />
        </FormGroup>
        <FormGroup>
          <Label htmlFor="order-fulfillment">Retirada ou entrega</Label>
          <Select id="order-fulfillment" value={fulfillment} onChange={e => setFulfillment(e.target.value as Fulfillment)}>
            {Object.entries(FULFILLMENT_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </Select>
        </FormGroup>
      </Row>

      {fulfillment === "delivery" && (
        <Row>
          <FormGroup>
            <Label htmlFor="order-address" required>Endereço</Label>
            <Input id="order-address" value={address} onChange={e => setAddress(e.target.value)} fullWidth />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="order-fee">Taxa de entrega (R$)</Label>
            <Input id="order-fee" value={deliveryFee} onChange={e => setDeliveryFee(e.target.value)} placeholder="0,00" />
          </FormGroup>
        </Row>
      )}

      <FormGroup>
        <Label>Itens</Label>
        {items.map((draft, index) => (
          <ItemCard key={draft.key} role="group" aria-label={`Item ${index + 1}`}>
            <Field>
              Tipo
              <Select
                aria-label={`Tipo do item ${index + 1}`}
                value={draft.kind}
                onChange={e => updateItem(draft.key, { kind: e.target.value as OrderItemKind, refId: "", description: "", unitPrice: "", unitCost: "" })}
              >
                {Object.entries(ITEM_KIND_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </Select>
            </Field>
            <Field>
              {draft.kind === "custom" ? "Descrição" : draft.kind === "bundle" ? "Conjunto" : "Bolo"}
              {draft.kind === "custom" ? (
                <Input aria-label={`Descrição do item ${index + 1}`} value={draft.description} onChange={e => updateItem(draft.key, { description: e.target.value })} placeholder="Ex: Brigadeiro" />
              ) : (
                <Select aria-label={`${draft.kind === "bundle" ? "Conjunto" : "Bolo"} do item ${index + 1}`} value={draft.refId} onChange={e => selectRef(draft, e.target.value)}>
                  <option value="" disabled>Selecione</option>
                  {/* Saved item whose cake/bundle no longer exists: keep showing what was sold */}
                  {draft.refId && !(draft.kind !== "bundle" ? cakeOptions.some(o => o.cake.id === draft.refId) : bundleOptions.some(b => b.id === draft.refId)) && (
                    <option value={draft.refId}>{draft.description || "Item"} (removido)</option>
                  )}
                  {draft.kind !== "bundle"
                    ? cakeOptions.map(o => <option key={o.cake.id} value={o.cake.id}>{o.label}</option>)
                    : bundleOptions.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                </Select>
              )}
            </Field>
            <Field>
              Qtd.
              <Input aria-label={`Quantidade do item ${index + 1}`} type="number" min="0" step="any" value={draft.quantity} onChange={e => updateItem(draft.key, { quantity: e.target.value })} />
            </Field>
            <Field>
              Preço un. (R$)
              <Input aria-label={`Preço do item ${index + 1}`} value={draft.unitPrice} onChange={e => updateItem(draft.key, { unitPrice: e.target.value })} placeholder="0,00" />
            </Field>
            <Field>
              Custo un. (R$)
              <Input aria-label={`Custo do item ${index + 1}`} value={draft.unitCost} onChange={e => updateItem(draft.key, { unitCost: e.target.value })} placeholder="opcional" />
            </Field>
            <Button type="button" variant="ghost" aria-label={`Remover item ${index + 1}`} onClick={() => setItems(prev => prev.filter(i => i.key !== draft.key))} disabled={items.length === 1}>
              <RiDeleteBinLine size={18} />
            </Button>
          </ItemCard>
        ))}
        <Button type="button" variant="secondary" onClick={() => setItems(prev => [...prev, itemDraft()])}>
          <RiAddLine size={18} />
          Adicionar item
        </Button>
        <HelperText>
          Bolos e conjuntos trazem o preço da calculadora{channel === "ifood" ? " (preço iFood)" : ""}; você pode alterar.
          Preço e custo ficam salvos no pedido.
        </HelperText>
      </FormGroup>

      <Row>
        <FormGroup>
          <Label htmlFor="order-discount">Desconto (R$)</Label>
          <Input id="order-discount" value={discount} onChange={e => setDiscount(e.target.value)} placeholder="0,00" />
        </FormGroup>
        <FormGroup>
          <Label htmlFor="order-payment">Forma de pagamento</Label>
          <Select id="order-payment" value={paymentMethod} onChange={e => setPaymentMethod(e.target.value as PaymentMethod | "")}>
            <option value="">Não informado</option>
            {Object.entries(PAYMENT_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </Select>
        </FormGroup>
        <FormGroup>
          <Label htmlFor="order-status">Situação</Label>
          <Select id="order-status" value={status} onChange={e => setStatus(e.target.value as OrderStatus)} disabled={!isEditing}>
            {Object.entries(STATUS_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </Select>
          <Inline>
            <input type="checkbox" checked={paid} onChange={e => setPaid(e.target.checked)} />
            Pago
          </Inline>
        </FormGroup>
      </Row>

      <FormGroup>
        <Label htmlFor="order-notes">Observações</Label>
        <TextArea id="order-notes" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Texto no bolo, decoração, alergias..." />
      </FormGroup>

      <Totals aria-label="Totais do pedido">
        <dt>Itens</dt><dd>R$ {formatPrice(totals.subtotal)}</dd>
        {totals.total !== totals.subtotal && (<><dt>Total</dt><dd>R$ {formatPrice(totals.total)}</dd></>)}
        {totals.fees > 0 && (<><dt>Comissão iFood ({marketplaceFee?.toLocaleString("pt-BR")}%)</dt><dd>- R$ {formatPrice(totals.fees)}</dd></>)}
        <dt>Lucro estimado{totals.hasUnknownCost ? "*" : ""}</dt><dd>R$ {formatPrice(totals.profit)}</dd>
      </Totals>
      {totals.hasUnknownCost && <HelperText>* Há itens sem custo; o lucro está superestimado.</HelperText>}
    </form>
  );
}
