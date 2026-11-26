import { requireApiRole } from "@/lib/server/next-session";
import { listBookPages } from "@/lib/server/offline-keys";

const NO_STORE = { "Cache-Control": "no-store, private", "X-Content-Type-Options": "nosniff" };

export async function GET(_req: Request, ctx: RouteContext<"/api/offline/books/[bookId]/manifest">): Promise<Response> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
  if (!auth.ok) return Response.json({ error: auth.error }, { status: auth.status, headers: NO_STORE });

  const { bookId } = await ctx.params;
  const listing = listBookPages(bookId);
  if (!listing || listing.pages.length === 0) {
    return Response.json({ error: "This book has no offline edition." }, { status: 404, headers: NO_STORE });
  }
  return Response.json(
    {
      bookId,
      title: listing.title,
      pages: listing.pages.map((p) => ({ n: p.n, bytes: p.bytes, mime: p.mime })),
      totalBytes: listing.pages.reduce((sum, p) => sum + p.bytes, 0),
    },
    { headers: NO_STORE },
  );
}
