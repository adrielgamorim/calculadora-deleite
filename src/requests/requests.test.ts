import { describe, expect, it, vi } from "vitest";

const DELETE = { __delete: true };

vi.mock("@helpers/service", () => ({ db: {} }));
vi.mock("firebase/firestore", () => ({
  collection: vi.fn(),
  getDoc: vi.fn(),
  getDocs: vi.fn(),
  doc: vi.fn(() => "docRef"),
  setDoc: vi.fn(() => Promise.resolve()),
  deleteDoc: vi.fn(),
  addDoc: vi.fn(),
  writeBatch: vi.fn(),
  deleteField: vi.fn(() => DELETE),
}));

import { setDoc } from "firebase/firestore";
import { updateDocument } from "@requests/requests";

describe("updateDocument", () => {
  it("removes fields explicitly cleared (undefined) instead of keeping the old value", async () => {
    await updateDocument("/orders/", "o1", { name: "Ana", address: undefined, dueTime: undefined });
    expect(setDoc).toHaveBeenCalledWith("docRef", { name: "Ana", address: DELETE, dueTime: DELETE }, { merge: true });
  });

  it("leaves fields that were not sent untouched", async () => {
    await updateDocument("/orders/", "o1", { paid: true } as never);
    expect(setDoc).toHaveBeenLastCalledWith("docRef", { paid: true }, { merge: true });
  });
});
