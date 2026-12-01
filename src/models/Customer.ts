import type { Base } from "@models/Base";

export interface Customer extends Base {
    phone?: string;
    address?: string;
    notes?: string;
}
