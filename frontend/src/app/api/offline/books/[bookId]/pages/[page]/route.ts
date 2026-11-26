import fs from "node:fs/promises";
import { requireApiRole } from "@/lib/server/next-session";
import { listBookPages } from "@/lib/server/offline-keys";
import { checkRateLimit, clientKeyFromRequest } from "@/lib/server/rate-limit";

const NO_STORE = { "Cache-Control": "no-store, private", "X-Content-Type-Options": "nosniff" };

/**
 * Streams one page to the in-app downloader, which encrypts it before it touches storage.
 * `no-store` keeps a plaintext copy out of the HTTP cache. `inline` + a generic filename
 * avoid a browser "save as" with a meaningful name if the URL is opened directly.
 */
export async function GET(req: Request, ctx: RouteContext<"/api/offline/books/[bookId]/pages/[page]">): Promise<Response> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
  if (!auth.ok) return Response.json({ error: auth.error }, { status: auth.status, headers: NO_STORE });

  const rl = checkRateLimit(clientKeyFromRequest(req, `offline-pages:${auth.session.userId}`), 900, 60_000);
  if (!rl.allowed) {
    return Response.json(
      { error: "Too many requests." },
      { status: 429, headers: { ...NO_STORE, "Retry-After": String(rl.retryAfterSec) } },
    );
  }

  const { bookId, page } = await ctx.params;
  const n = Number(page);
  if (!Number.isInteger(n) || n < 1 || n > 9999) {
    return Response.json({ error: "Invalid page." }, { status: 400, headers: NO_STORE });
  }
  const entry = listBookPages(bookId)?.pages.find((p) => p.n === n);
  if (!entry) return Response.json({ error: "Page not found." }, { status: 404, headers: NO_STORE });

  const data = await fs.readFile(entry.file);
  return new Response(new Uint8Array(data), {
    headers: {
      ...NO_STORE,
      "Content-Type": entry.mime,
      "Content-Length": String(data.byteLength),
      "Content-Disposition": 'inline; filename="page"',
      "Cross-Origin-Resource-Policy": "same-origin",
    },
  });
}
