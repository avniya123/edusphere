/** Minimal promise wrapper over the app's sandboxed IndexedDB database (origin-private). */

export const DB_NAME = "edusphere-secure-offline";
const DB_VERSION = 1;

export interface DeviceRecord {
  id: "device";
  deviceId: string;
  userId: string;
  salt: Uint8Array<ArrayBuffer>;
  key: CryptoKey; // non-extractable; IndexedDB stores it by structured clone, never as raw bytes
  lease: string;
  expiresAt: number;
}

export interface BookRecord {
  bookId: string;
  userId: string;
  title: string;
  pageNumbers: number[];
  storedPages: number;
  bytes: number;
  complete: boolean;
  savedAt: number;
}

export interface PageRecord {
  id: string; // `${bookId}:${n}`
  bookId: string;
  n: number;
  mime: string;
  iv: Uint8Array<ArrayBuffer>;
  ct: ArrayBuffer;
}

let dbPromise: Promise<IDBDatabase> | null = null;

export function openDb(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("indexeddb-unavailable"));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains("meta")) db.createObjectStore("meta", { keyPath: "id" });
      if (!db.objectStoreNames.contains("books")) db.createObjectStore("books", { keyPath: "bookId" });
      if (!db.objectStoreNames.contains("pages")) {
        db.createObjectStore("pages", { keyPath: "id" }).createIndex("bookId", "bookId", { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => {
      dbPromise = null;
      reject(req.error ?? new Error("indexeddb-open-failed"));
    };
    req.onblocked = () => reject(new Error("indexeddb-blocked"));
  });
  return dbPromise;
}

function done(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error ?? new Error("transaction-aborted"));
  });
}

function result<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function get<T>(store: "meta" | "books" | "pages", key: string): Promise<T | undefined> {
  const db = await openDb();
  return result(db.transaction(store).objectStore(store).get(key)) as Promise<T | undefined>;
}

export async function put(store: "meta" | "books" | "pages", value: unknown): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(store, "readwrite");
  tx.objectStore(store).put(value);
  await done(tx);
}

export async function getAll<T>(store: "books"): Promise<T[]> {
  const db = await openDb();
  return result(db.transaction(store).objectStore(store).getAll()) as Promise<T[]>;
}

export async function pageKeysFor(bookId: string): Promise<string[]> {
  const db = await openDb();
  const keys = await result(db.transaction("pages").objectStore("pages").index("bookId").getAllKeys(bookId));
  return keys.map(String);
}

export async function deleteBook(bookId: string): Promise<void> {
  const keys = await pageKeysFor(bookId);
  const db = await openDb();
  const tx = db.transaction(["books", "pages"], "readwrite");
  const pages = tx.objectStore("pages");
  for (const k of keys) pages.delete(k);
  tx.objectStore("books").delete(bookId);
  await done(tx);
}

export async function clearAll(): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(["meta", "books", "pages"], "readwrite");
  tx.objectStore("meta").clear();
  tx.objectStore("books").clear();
  tx.objectStore("pages").clear();
  await done(tx);
}
