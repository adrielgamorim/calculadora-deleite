import type { Base } from "@models/Base";

export type OrderItemKind = "cake" | "slice" | "bundle" | "custom";
export type OrderStatus = "pending" | "delivered" | "cancelled";
export type OrderChannel = "counter" | "order" | "ifood" | "whatsapp" | "instagram" | "other";
export type Fulfillment = "pickup" | "delivery";
export type PaymentMethod = "pix" | "cash" | "card" | "other";

export interface OrderItem {
    kind: OrderItemKind;
    /** Cake id (cake and slice items) or bundle id; not set for custom items */
    refId?: string;
    /** Snapshot of the name at sale time (e.g. "Chocolate - Aro 25", "Brigadeiro") */
    description: string;
    quantity: number;
    /** Price per unit, saved at sale time */
    unitPrice: number;
    /** Cost per unit at sale time (for profit); optional for custom items */
    unitCost?: number;
}

/** A sale or custom order. `name` (from Base) holds the customer name. */
export interface Order extends Base {
    customerPhone?: string;
    customerId?: string;
    items: OrderItem[];
    channel: OrderChannel;
    /** Commission (%) kept by the marketplace (iFood), saved at sale time; reduces the profit */
    marketplaceFee?: number;
    /** YYYY-MM-DD */
    orderDate: string;
    /** YYYY-MM-DD: delivery or pickup date */
    dueDate: string;
    /** HH:MM (optional) */
    dueTime?: string;
    fulfillment: Fulfillment;
    address?: string;
    deliveryFee: number;
    discount: number;
    status: OrderStatus;
    paid: boolean;
    paymentMethod?: PaymentMethod;
    notes?: string;
    createdAt?: string;
}
