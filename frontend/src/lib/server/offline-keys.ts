import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { findBook } from "@/data/books";
import { getSessionSecret } from "@/lib/server/env";

/**
 * Server half of the secure offline textbook store (client half: src/lib/secure-offline).
 *
 * The server never sees or stores the device's AES key. It issues a per-(user, device)
 * key-derivation secret plus a signed 30-day lease. The browser runs HKDF-SHA256 over the
 * secret to get a NON-EXTRACTABLE AES-256-GCM key and then discards the secret. The
 * secret is deterministic per (user, device), so renewing a lease yields the same key and
 * already-downloaded books stay readable.
 */

export const OFFLINE_LEASE_DAYS = 30;
const DEVICE_ID = /^[a-f0-9]{32}$/;

function masterKey(): Buffer {
  const explicit = process.env.EDUSPHERE_OFFLINE_SECRET?.trim();
  const base = explicit && explicit.length >= 32 ? explicit : getSessionSecret();
  // Domain-separated from session signing so one key never serves two purposes.
  return crypto.createHmac("sha256", base).update("edusphere-offline-master-v1").digest();
}

export function isValidDeviceId(deviceId: unknown): deviceId is string {
  return typeof deviceId === "string" && DEVICE_ID.test(deviceId);
}

export interface OfflineGrant {
  version: 1;
  userId: string;
  deviceId: string;
  /** base64url, 32 bytes: HKDF input keying material for the device key. */
  secret: string;
  /** Signed lease; the client re-presents it to check renewal. */
  lease: string;
  expiresAt: number;
}

export function issueOfflineGrant(userId: string, deviceId: string, now = Date.now()): OfflineGrant {
  const key = masterKey();
  const secret = crypto.createHmac("sha256", key).update(`secret|v1|${userId}|${deviceId}`).digest("base64url");
  const expiresAt = now + OFFLINE_LEASE_DAYS * 24 * 60 * 60 * 1000;
  const body = Buffer.from(JSON.stringify({ v: 1, u: userId, d: deviceId, exp: expiresAt })).toString("base64url");
  const sig = crypto.createHmac("sha256", key).update(`lease|${body}`).digest("base64url");
  return { version: 1, userId, deviceId, secret, lease: `${body}.${sig}`, expiresAt };
}

export function verifyLease(lease: string, userId: string, now = Date.now()): boolean {
  const [body, sig] = lease.split(".");
  if (!body || !sig) return false;
  const expected = crypto.createHmac("sha256", masterKey()).update(`lease|${body}`).digest();
  const given = Buffer.from(sig, "base64url");
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) return false;
  try {
    const data = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as { u?: string; exp?: number };
    return data.u === userId && typeof data.exp === "number" && data.exp > now;
  } catch {
    return false;
  }
}

/* ---------------- textbook page files ---------------- */

const PUBLIC_DIR = path.join(process.cwd(), "public");
const PAGE_FILE = /^page-(\d{3,4})\.(webp|png|jpe?g)$/i;

export interface BookPageFile {
  n: number;
  file: string;
  /** Public URL of the scan, e.g. /textbooks/class-5/maths/page-010.webp */
  url: string;
  mime: string;
  bytes: number;
}

/** Lists a SCERT book's scanned pages from the folder holding its cover image. */
export function listBookPages(bookId: string): { title: string; pages: BookPageFile[] } | null {
  const book = findBook(bookId);
  if (!book?.coverUrl || !book.coverUrl.startsWith("/textbooks/")) return null;
  const dir = path.resolve(PUBLIC_DIR, path.dirname(book.coverUrl).replace(/^\/+/, ""));
  // Never leave public/textbooks, whatever the book data says.
  if (!dir.startsWith(path.join(PUBLIC_DIR, "textbooks") + path.sep)) return null;
  let names: string[];
  try {
    names = fs.readdirSync(dir);
  } catch {
    return null;
  }
  const pages: BookPageFile[] = [];
  for (const name of names) {
    const m = PAGE_FILE.exec(name);
    if (!m) continue;
    const ext = m[2].toLowerCase();
    const file = path.join(dir, name);
    pages.push({
      n: Number(m[1]),
      file,
      url: "/" + path.relative(PUBLIC_DIR, file).split(path.sep).join("/"),
      mime: ext === "webp" ? "image/webp" : ext === "png" ? "image/png" : "image/jpeg",
      bytes: fs.statSync(file).size,
    });
  }
  pages.sort((a, b) => a.n - b.n);
  return { title: book.title.en, pages };
}
