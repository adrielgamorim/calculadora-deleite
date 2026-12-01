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
