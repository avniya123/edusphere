"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { decryptBytes, deriveDeviceKey, encryptBytes, pageAad, randomBytes, randomHex } from "./crypto";
import {
  type BookRecord,
  type DeviceRecord,
  type PageRecord,
  clearAll,
  deleteBook,
  get,
  getAll,
  pageKeysFor,
  put,
} from "./idb";

/*
 * Secure in-app offline textbook store.
 *
 * What it guarantees
 *  - Pages exist on the device only as AES-256-GCM ciphertext inside the app's
 *    origin-private IndexedDB sandbox: not in the Downloads folder, file manager,
 *    gallery or HTTP cache (the page API is `no-store`).
 *  - The key is non-extractable, bound to (user, device), and the data is wiped when a
 *    different user signs in on the device or when the user signs out.
 *  - The app never creates a download link, blob URL, share-sheet entry or <img> for a
 *    page: the reader decrypts into memory and paints onto a <canvas>.
 *  - Offline reading needs a lease renewed online at least every 30 days.
 *
 * What a browser cannot guarantee: a determined user with devtools or a screenshot tool
 * can still capture what is on screen. These controls stop casual copying and sharing of
 * files; they are not DRM.
 */

export type OfflineErrorCode =
  | "signed-out"
  | "offline"
  | "lease-expired"
  | "storage-full"
  | "storage-unavailable"
  | "not-available"
  | "network"
  | "tampered";

export class OfflineError extends Error {
  constructor(readonly code: OfflineErrorCode, message?: string) {
    super(message ?? code);
  }
}

interface Grant {
  userId: string;
  deviceId: string;
  secret: string;
  lease: string;
  expiresAt: number;
}

interface Manifest {
  bookId: string;
  title: string;
  pages: { n: number; bytes: number; mime: string }[];
  totalBytes: number;
}

/* ---------------- shared state (so every button/card stays in sync) ---------------- */

export type BookStatus =
  | { status: "unknown" }
  | { status: "absent" }
  | { status: "downloading"; done: number; total: number }
  /** `userId` is the owner of the stored copy: UI must not show another user's books. */
  | { status: "partial"; stored: number; total: number; userId: string }
  | { status: "ready"; pages: number; bytes: number; userId: string }
  | { status: "error"; code: OfflineErrorCode };

let statuses: Record<string, BookStatus> = {};
const listeners = new Set<() => void>();
const controllers = new Map<string, { ctrl: AbortController; userCancelled: boolean }>();

function setStatus(bookId: string, status: BookStatus) {
  statuses = { ...statuses, [bookId]: status };
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

const UNKNOWN: BookStatus = { status: "unknown" };

/* ---------------- device key ---------------- */

async function requestGrant(deviceId: string): Promise<Grant> {
  let res: Response;
  try {
    res = await fetch("/api/offline/grant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ deviceId }),
      cache: "no-store",
      credentials: "same-origin",
    });
  } catch {
    throw new OfflineError("offline");
  }
  if (res.status === 401 || res.status === 403) throw new OfflineError("signed-out");
  if (!res.ok) throw new OfflineError("network", `grant failed: ${res.status}`);
  return (await res.json()) as Grant;
}

/**
 * Returns this device's key, creating or renewing it when online.
 * `expectedUserId` (from the client session) guards offline use by a different user.
 */
async function ensureDevice(
  expectedUserId: string | null,
  { requireOnline = false, keepBookId }: { requireOnline?: boolean; keepBookId?: string } = {},
): Promise<DeviceRecord> {
  const existing = await get<DeviceRecord>("meta", "device");
  const online = typeof navigator === "undefined" || navigator.onLine;

  if (existing && expectedUserId && existing.userId !== expectedUserId) {
    // Another child's books never stay readable on a shared device. The download that
    // triggered this wipe (keepBookId) must survive it, or the first tap after a user
    // switch would silently cancel itself.
    await wipeStore(keepBookId);
    return ensureDevice(expectedUserId, { requireOnline, keepBookId });
  }

  if (existing && (!online || (!requireOnline && existing.expiresAt > Date.now() + 24 * 3600_000))) {
    if (existing.expiresAt < Date.now()) throw new OfflineError("lease-expired");
    return existing;
  }
  if (!online) {
    if (requireOnline) throw new OfflineError("offline");
    throw new OfflineError(existing ? "lease-expired" : "offline");
  }

  const deviceId = existing?.deviceId ?? randomHex(16);
  let grant: Grant;
  try {
    grant = await requestGrant(deviceId);
  } catch (err) {
    // Server unreachable while the current lease is still valid: keep reading.
    if (!requireOnline && existing && existing.expiresAt > Date.now()) return existing;
    throw err;
  }
  if (existing && existing.userId !== grant.userId) {
    await wipeStore(keepBookId);
    return ensureDevice(grant.userId, { requireOnline, keepBookId });
  }
  // Same (user, device) -> same server secret -> same key, so renewing keeps old books readable.
  const salt = existing?.salt ?? randomBytes(16);
  const key = existing?.key ?? (await deriveDeviceKey(grant.secret, salt, grant.userId));
  const record: DeviceRecord = {
    id: "device",
    deviceId,
    userId: grant.userId,
    salt,
    key,
    lease: grant.lease,
    expiresAt: grant.expiresAt,
  };
  grant.secret = ""; // drop the key material reference as soon as the key exists
  await put("meta", record);
  return record;
}

/* ---------------- public API ---------------- */

/**
 * Pages actually stored for an incomplete book. `BookRecord.storedPages` is only written
 * when a download starts and when it completes, so after a cancel or a network error it
 * still holds the count from before that run.
 */
async function storedPageCount(rec: BookRecord): Promise<number> {
  if (rec.complete) return rec.pageNumbers.length;
  try {
    return Math.min(rec.pageNumbers.length, (await pageKeysFor(rec.bookId)).length);
  } catch {
    return rec.storedPages;
  }
}

/** Maps any failure of the download pipeline to the code the UI explains to the child. */
function downloadErrorCode(err: unknown): OfflineErrorCode {
  if (err instanceof OfflineError) return err.code;
  if (err instanceof DOMException) {
    if (err.name === "QuotaExceededError") return "storage-full";
    if (err.name === "AbortError" || err.name === "NetworkError" || err.name === "TimeoutError") return "network";
    return "storage-unavailable"; // IndexedDB InvalidState/Unknown/NotFound/... (private mode, blocked data)
  }
  if (err instanceof Error && (err.message.startsWith("indexeddb") || err.message === "transaction-aborted")) {
    return "storage-unavailable";
  }
  return "network";
}

export async function refreshBookStatus(bookId: string): Promise<BookStatus> {
  if (controllers.has(bookId)) return statuses[bookId] ?? UNKNOWN;
  try {
    const rec = await get<BookRecord>("books", bookId);
    const status: BookStatus = !rec
      ? { status: "absent" }
      : rec.complete
        ? { status: "ready", pages: rec.pageNumbers.length, bytes: rec.bytes, userId: rec.userId }
        : {
            status: "partial",
            stored: await storedPageCount(rec),
            total: rec.pageNumbers.length,
            userId: rec.userId,
          };
    // A download may have started while we were reading: its live progress wins.
    if (controllers.has(bookId)) return statuses[bookId] ?? UNKNOWN;
    setStatus(bookId, status);
    return status;
  } catch {
    const status: BookStatus = { status: "error", code: "storage-unavailable" };
    setStatus(bookId, status);
    return status;
  }
}

export async function downloadBookSecurely(bookId: string, expectedUserId: string | null): Promise<void> {
  if (controllers.has(bookId)) return;
  const entry = { ctrl: new AbortController(), userCancelled: false };
  const controller = entry.ctrl;
  controllers.set(bookId, entry);
  let firstError: unknown = null;
  try {
    const device = await ensureDevice(expectedUserId, { requireOnline: true, keepBookId: bookId });

    const mres = await fetch(`/api/offline/books/${encodeURIComponent(bookId)}/manifest`, {
      cache: "no-store",
      signal: controller.signal,
    });
    if (mres.status === 401 || mres.status === 403) throw new OfflineError("signed-out");
    if (mres.status === 404) throw new OfflineError("not-available");
    if (!mres.ok) throw new OfflineError("network");
    const manifest = (await mres.json()) as Manifest;

    const already = new Set((await pageKeysFor(bookId)).map((k) => Number(k.split(":").pop())));
    const todo = manifest.pages.filter((p) => !already.has(p.n));
    const needBytes = todo.reduce((s, p) => s + p.bytes, 0) * 1.05;

    if (navigator.storage?.estimate) {
      const { quota = 0, usage = 0 } = await navigator.storage.estimate();
      if (quota && quota - usage < needBytes) throw new OfflineError("storage-full");
    }
    // Ask the browser not to evict the sandbox under storage pressure.
    void navigator.storage?.persist?.().catch(() => false);

    const record: BookRecord = {
      bookId,
      userId: device.userId,
      title: manifest.title,
      pageNumbers: manifest.pages.map((p) => p.n),
      storedPages: already.size,
      bytes: manifest.totalBytes,
      complete: false,
      savedAt: Date.now(),
    };
    // Remove/wipe may have aborted us during the awaits above (no fetch notices it): don't
    // resurrect a book record the user just deleted.
    controller.signal.throwIfAborted();
    await put("books", record);
    setStatus(bookId, { status: "downloading", done: already.size, total: manifest.pages.length });

    let doneCount = already.size;
    const queue = todo.slice();
    const worker = async () => {
      for (let p = queue.shift(); p; p = queue.shift()) {
        const res = await fetch(`/api/offline/books/${encodeURIComponent(bookId)}/pages/${p.n}`, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (res.status === 401 || res.status === 403) throw new OfflineError("signed-out");
        if (!res.ok) throw new OfflineError("network");
        const plain = await res.arrayBuffer();
        const { iv, ct } = await encryptBytes(device.key, plain, pageAad(device.userId, bookId, p.n));
        const page: PageRecord = { id: `${bookId}:${p.n}`, bookId, n: p.n, mime: p.mime, iv, ct };
        controller.signal.throwIfAborted(); // no orphan ciphertext after remove/wipe
        await put("pages", page);
        doneCount += 1;
        setStatus(bookId, { status: "downloading", done: doneCount, total: manifest.pages.length });
      }
    };
    // First failure stops the other workers instead of letting them keep downloading.
    const guarded = () =>
      worker().catch((e) => {
        firstError ??= e;
        controller.abort();
        throw e;
      });
    await Promise.all([guarded(), guarded(), guarded(), guarded()]);

    controller.signal.throwIfAborted();
    await put("books", { ...record, storedPages: manifest.pages.length, complete: true, savedAt: Date.now() });
    setStatus(bookId, {
      status: "ready",
      pages: manifest.pages.length,
      bytes: manifest.totalBytes,
      userId: device.userId,
    });
  } catch (err) {
    if (controllers.get(bookId) === entry) controllers.delete(bookId);
    if (entry.userCancelled) {
      await refreshBookStatus(bookId);
      return;
    }
    setStatus(bookId, { status: "error", code: downloadErrorCode(firstError ?? err) });
    return;
  }
  if (controllers.get(bookId) === entry) controllers.delete(bookId);
}

export function cancelDownload(bookId: string) {
  const entry = controllers.get(bookId);
  if (!entry) return;
  entry.userCancelled = true;
  entry.ctrl.abort();
}

export async function removeOfflineBook(bookId: string): Promise<void> {
  cancelDownload(bookId);
  await deleteBook(bookId);
  setStatus(bookId, { status: "absent" });
}

export async function listOfflineBooks(): Promise<BookRecord[]> {
  try {
    const books = await getAll<BookRecord>("books");
    // storedPages on an incomplete record can be stale (see storedPageCount).
    return await Promise.all(
      books.map(async (b) => (b.complete ? b : { ...b, storedPages: await storedPageCount(b) })),
    );
  } catch {
    return [];
  }
}

export async function openOfflineBook(
  bookId: string,
  expectedUserId: string | null,
): Promise<{ record: BookRecord; device: DeviceRecord }> {
  const device = await ensureDevice(expectedUserId);
  const record = await get<BookRecord>("books", bookId);
  if (!record || record.userId !== device.userId) throw new OfflineError("not-available");
  return { record, device };
}

/** Decrypts one page into an ImageBitmap for canvas rendering (never a URL). */
export async function decryptPageBitmap(device: DeviceRecord, bookId: string, n: number): Promise<ImageBitmap> {
  const page = await get<PageRecord>("pages", `${bookId}:${n}`);
  if (!page) throw new OfflineError("not-available");
  let plain: ArrayBuffer;
  try {
    plain = await decryptBytes(device.key, page.iv, page.ct, pageAad(device.userId, bookId, n));
  } catch {
    throw new OfflineError("tampered"); // GCM tag mismatch: modified, swapped or foreign data
  }
  return createImageBitmap(new Blob([plain], { type: page.mime }));
}

export function wipeAllOfflineData(): Promise<void> {
  return wipeStore();
}

/** Aborts downloads, erases every store and resets statuses, sparing `keepBookId`'s download. */
async function wipeStore(keepBookId?: string): Promise<void> {
  controllers.forEach((c, id) => {
    if (id === keepBookId) return;
    c.userCancelled = true;
    c.ctrl.abort();
    controllers.delete(id);
  });
  try {
    await clearAll();
  } catch {
    // database unavailable: nothing stored
  }
  const next: Record<string, BookStatus> = {};
  for (const [id, s] of Object.entries(statuses)) next[id] = id === keepBookId ? s : { status: "absent" };
  statuses = next;
  listeners.forEach((l) => l());
}

/** Live status for one book; loads the stored state on mount. */
export function useSecureBook(bookId: string) {
  const status = useSyncExternalStore(
    subscribe,
    () => statuses[bookId] ?? UNKNOWN,
    () => UNKNOWN,
  );
  useEffect(() => {
    void refreshBookStatus(bookId);
  }, [bookId]);
  const download = useCallback((userId: string | null) => downloadBookSecurely(bookId, userId), [bookId]);
  const remove = useCallback(() => removeOfflineBook(bookId), [bookId]);
  const cancel = useCallback(() => cancelDownload(bookId), [bookId]);
  return { status, download, remove, cancel };
}
