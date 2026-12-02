import { db } from "@helpers/service";
import { collection, getDoc, getDocs, doc, setDoc, deleteDoc, addDoc, writeBatch, deleteField, onSnapshot } from "firebase/firestore";
import type { Base } from "@models/Base";

export async function getDocuments<T>(collectionName: string): Promise<T[]> {
  const collectionRef = collection(db, collectionName);
  const snapshot = await getDocs(collectionRef);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as T[];
}

/**
 * Listens to a whole collection: `onData` gets every document now and again after each
 * change. After the first load Firestore only reads (and bills) the changed documents.
 */
export function subscribeDocuments<T>(
  collectionName: string,
  onData: (docs: T[]) => void,
  onError: (error: Error) => void
): () => void {
  return onSnapshot(
    collection(db, collectionName),
    snapshot => onData(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as T[]),
    onError
  );
}

export async function getDocumentById<T>(collectionName: string, id: string): Promise<T | null> {
  const docRef = doc(db, collectionName, id);
  const snapshot = await getDoc(docRef);
  return snapshot.exists() ? ({ id: snapshot.id, ...snapshot.data() } as T) : null;
}

export async function addDocument<T extends Base>(collectionName: string, data: T): Promise<string> {
  const collectionRef = collection(db, collectionName);
  const docRef = await addDoc(collectionRef, data);
  return docRef.id;
}

/**
 * Merges fields into a document. A top-level field explicitly set to `undefined` is
 * removed (otherwise the merge would keep its old value, e.g. a cleared address).
 */
export async function updateDocument<T extends Base>(collectionName: string, id: string, data: Partial<T>): Promise<void> {
  const docRef = doc(db, collectionName, id);
  const payload = Object.fromEntries(
    Object.entries(data).map(([key, value]) => [key, value === undefined ? deleteField() : value])
  );
  await setDoc(docRef, payload, { merge: true });
}

export async function deleteDocument(collectionName: string, id: string): Promise<void> {
  const docRef = doc(db, collectionName, id);
  await deleteDoc(docRef);
}

/**
 * Overwrites whole documents (set without merge, so legacy fields are removed).
 * Firestore batches hold up to 500 writes; each chunk is atomic, the whole run is not,
 * so callers must be idempotent (safe to run again after a partial failure).
 */
export async function replaceDocuments(
  docs: Array<{ collection: string; id: string; data: Record<string, unknown> }>
): Promise<void> {
  const CHUNK = 400;
  for (let i = 0; i < docs.length; i += CHUNK) {
    const batch = writeBatch(db);
    for (const d of docs.slice(i, i + CHUNK)) {
      batch.set(doc(db, d.collection, d.id), d.data);
    }
    await batch.commit();
  }
}
