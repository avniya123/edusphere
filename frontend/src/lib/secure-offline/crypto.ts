/**
 * AES-256-GCM encryption for offline textbook pages (Web Crypto, no dependencies).
 *
 * Key: HKDF-SHA256(ikm = server-issued 256-bit secret, salt = random per-device 128-bit,
 *      info = "edusphere-offline-aes256gcm-v1|<userId>") -> AES-GCM-256, extractable: false.
 *   HKDF, not PBKDF2: the input is already a uniformly random 256-bit secret, so a slow
 *   password hash adds latency without adding security.
 * Each page: fresh random 96-bit IV; AAD = "<userId>|<bookId>|<page>" so a ciphertext cannot
 *   be swapped to another page, book or user without failing authentication.
 */

export const KDF_INFO = "edusphere-offline-aes256gcm-v1";

const enc = new TextEncoder();

export function b64urlToBytes(value: string): Uint8Array<ArrayBuffer> {
  const b64 = value.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((value.length + 3) % 4);
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export function randomBytes(length: number): Uint8Array<ArrayBuffer> {
  return crypto.getRandomValues(new Uint8Array(length));
}

export function randomHex(bytes: number): string {
  return Array.from(randomBytes(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function deriveDeviceKey(secretB64url: string, salt: Uint8Array<ArrayBuffer>, userId: string): Promise<CryptoKey> {
  const ikm = b64urlToBytes(secretB64url);
  try {
    const base = await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveKey"]);
    return await crypto.subtle.deriveKey(
      { name: "HKDF", hash: "SHA-256", salt, info: enc.encode(`${KDF_INFO}|${userId}`) },
      base,
      { name: "AES-GCM", length: 256 },
      false, // non-extractable: page scripts (and devtools) cannot export the raw key bytes
      ["encrypt", "decrypt"],
    );
  } finally {
    ikm.fill(0);
  }
}

export function pageAad(userId: string, bookId: string, page: number): Uint8Array<ArrayBuffer> {
  return enc.encode(`${userId}|${bookId}|${page}`);
}

export async function encryptBytes(
  key: CryptoKey,
  plain: ArrayBuffer,
  aad: Uint8Array<ArrayBuffer>,
): Promise<{ iv: Uint8Array<ArrayBuffer>; ct: ArrayBuffer }> {
  const iv = randomBytes(12);
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: aad, tagLength: 128 }, key, plain);
  return { iv, ct };
}

export async function decryptBytes(
  key: CryptoKey,
  iv: Uint8Array<ArrayBuffer>,
  ct: ArrayBuffer,
  aad: Uint8Array<ArrayBuffer>,
): Promise<ArrayBuffer> {
  return crypto.subtle.decrypt({ name: "AES-GCM", iv, additionalData: aad, tagLength: 128 }, key, ct);
}
