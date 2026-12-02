import { readFileSync } from "node:fs";
import { afterAll, beforeAll, beforeEach, describe, it } from "vitest";
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from "@firebase/rules-unit-testing";
import { deleteDoc, doc, getDoc, getDocs, collection, setDoc } from "firebase/firestore";

const PROJECT_ID = "demo-calculadora-deleite";
const ALLOWED = "dona@example.com";
const APP_COLLECTIONS = ["ingredients", "bundles", "cakes", "sizes", "config", "orders", "customers"];

let env: RulesTestEnvironment;

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: { rules: readFileSync("firestore.rules", "utf8") },
  });
});

afterAll(async () => {
  await env.cleanup();
});

beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async ctx => {
    const db = ctx.firestore();
    await setDoc(doc(db, "allowedUsers", ALLOWED), { addedAt: "2026-12-01" });
    for (const name of APP_COLLECTIONS) await setDoc(doc(db, name, "seed"), { name: "seed" });
  });
});

function user(email: string | null, verified = true) {
  return email
    ? env.authenticatedContext(`uid-${email}`, { email, email_verified: verified }).firestore()
    : env.unauthenticatedContext().firestore();
}

describe("authorized user (listed in allowedUsers)", () => {
  it.each(APP_COLLECTIONS)("can read and write %s", async name => {
    const db = user(ALLOWED);
    await assertSucceeds(getDocs(collection(db, name)));
    await assertSucceeds(setDoc(doc(db, name, "new"), { name: "x" }));
    await assertSucceeds(deleteDoc(doc(db, name, "seed")));
  });

  it("is matched case-insensitively", async () => {
    await assertSucceeds(getDocs(collection(user("Dona@Example.com"), "cakes")));
  });

  it("can read only its own allowedUsers entry and never write it", async () => {
    const db = user(ALLOWED);
    await assertSucceeds(getDoc(doc(db, "allowedUsers", ALLOWED)));
    await assertFails(getDoc(doc(db, "allowedUsers", "outra@example.com")));
    await assertFails(getDocs(collection(db, "allowedUsers")));
    await assertFails(setDoc(doc(db, "allowedUsers", "intruso@example.com"), {}));
  });

  it("cannot use collections the app does not know", async () => {
    await assertFails(setDoc(doc(user(ALLOWED), "random", "x"), { a: 1 }));
  });
});

describe("document format", () => {
  it("accepts documents shaped like the ones the app saves", async () => {
    const db = user(ALLOWED);
    await assertSucceeds(setDoc(doc(db, "ingredients", "i"), {
      name: "Farinha", price: 6, quantity: 1, unit: "kg", priceUpdatedAt: "2026-12-01T12:00:00.000Z",
      priceHistory: [{ price: 5, quantity: 1, unit: "kg", date: "" }],
    }));
    await assertSucceeds(setDoc(doc(db, "bundles", "b"), { name: "Ganache", ingredients: [{ ingredientId: "i", quantity: 100 }] }));
    await assertSucceeds(setDoc(doc(db, "cakes", "c"), {
      name: "Chocolate", frame: "frame15", prepMinutes: 60, ingredients: [], bundles: [{ id: "b", quantityOverrides: [] }],
    }));
    await assertSucceeds(setDoc(doc(db, "sizes", "s"), { name: "Aro 15", slices: 8, packagingPrice: 5 }));
    await assertSucceeds(setDoc(doc(db, "config", "c"), {
      name: "Configurações", conversionRate: 33.33, ifoodTax: 27, slicePackagingPrice: 1.5, roundingStrategy: "to_90",
      frame15PackagingPrice: 5,
    }));
    await assertSucceeds(setDoc(doc(db, "orders", "o"), {
      name: "Maria", items: [{ kind: "slice", refId: "c", description: "Chocolate - fatia", quantity: 2, unitPrice: 9.9 }],
      channel: "ifood", marketplaceFee: 27, orderDate: "2026-12-01", dueDate: "2026-12-02", fulfillment: "delivery",
      address: "Rua A, 1", deliveryFee: 8, discount: 0, status: "pending", paid: false, paymentMethod: "pix",
    }));
    await assertSucceeds(setDoc(doc(db, "customers", "c"), { name: "Maria", phone: "11987654321" }));
  });

  it("rejects fields with the wrong type or value", async () => {
    const db = user(ALLOWED);
    await assertFails(setDoc(doc(db, "ingredients", "i"), { name: "Farinha", price: "6" }));
    await assertFails(setDoc(doc(db, "cakes", "c"), { name: 42 }));
    await assertFails(setDoc(doc(db, "sizes", "s"), { name: "Aro", slices: "8" }));
    await assertFails(setDoc(doc(db, "config", "c"), { conversionRate: "33" }));
    await assertFails(setDoc(doc(db, "orders", "o"), { name: "Maria", status: "lost" }));
    await assertFails(setDoc(doc(db, "orders", "o"), { name: "Maria", items: "bolo" }));
    await assertFails(setDoc(doc(db, "orders", "o"), { name: "Maria", paid: "sim" }));
    await assertFails(setDoc(doc(db, "customers", "c"), { name: "x".repeat(301) }));
  });

  it("checks the merged document on partial updates, so old documents stay editable", async () => {
    const db = user(ALLOWED);
    await assertSucceeds(setDoc(doc(db, "orders", "seed"), { status: "delivered" }, { merge: true }));
    await assertFails(setDoc(doc(db, "orders", "seed"), { deliveryFee: "8" }, { merge: true }));
  });
});

describe("other accounts", () => {
  it.each(APP_COLLECTIONS)("a signed-in but not allowed account cannot read or write %s", async name => {
    const db = user("intruso@example.com");
    await assertFails(getDocs(collection(db, name)));
    await assertFails(getDoc(doc(db, name, "seed")));
    await assertFails(setDoc(doc(db, name, "new"), { name: "x" }));
    await assertFails(deleteDoc(doc(db, name, "seed")));
  });

  it("an allowed e-mail that is not verified is denied", async () => {
    await assertFails(getDocs(collection(user(ALLOWED, false), "cakes")));
  });

  it("anonymous requests are denied", async () => {
    await assertFails(getDocs(collection(user(null), "cakes")));
  });

  it("a not allowed account can check its own (missing) entry, to see it is not authorized", async () => {
    const db = user("intruso@example.com");
    await assertSucceeds(getDoc(doc(db, "allowedUsers", "intruso@example.com")));
    await assertFails(setDoc(doc(db, "allowedUsers", "intruso@example.com"), {}));
  });
});
