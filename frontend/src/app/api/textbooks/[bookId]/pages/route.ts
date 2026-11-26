import fs from "node:fs";
import { requireApiRole } from "@/lib/server/next-session";
import { listBookPages } from "@/lib/server/offline-keys";
import { dataDir } from "@/lib/server/paths";

const NO_STORE = { "Cache-Control": "no-store, private", "X-Content-Type-Options": "nosniff" };

/** Pixel size of a .webp file from its header (VP8, VP8L or VP8X), without decoding it. */
function webpSize(file: string): { w: number; h: number } | null {
  try {
    const fd = fs.openSync(file, "r");
    const head = Buffer.alloc(32);
    fs.readSync(fd, head, 0, 32, 0);
    fs.closeSync(fd);
    if (head.toString("ascii", 0, 4) !== "RIFF") return null;
    const kind = head.toString("ascii", 12, 16);
    if (kind === "VP8X") return { w: 1 + head.readUIntLE(24, 3), h: 1 + head.readUIntLE(27, 3) };
    if (kind === "VP8 ") return { w: head.readUInt16LE(26) & 0x3fff, h: head.readUInt16LE(28) & 0x3fff };
    if (kind === "VP8L") {
      const bits = head.readUInt32LE(21);
      return { w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1 };
    }
  } catch {
    // fall through
  }
  return null;
}

/** The page that holds the table of contents, from the headings extracted from the PDF (null if unknown). */
function contentsPage(coverUrl: string | undefined): number | null {
  const m = /\/textbooks\/class-(\d+)\/([^/]+)\//.exec(coverUrl ?? "");
  if (!m) return null;
  try {
    const file = dataDir("textbook-headings", `class-${m[1]}-${m[2]}.json`);
    const data = JSON.parse(fs.readFileSync(file, "utf8")) as { headings: { p: number; title: string }[] };
    return data.headings.find((h) => h.p <= 15 && /^(index|contents?|table of contents)/i.test(h.title))?.p ?? null;
  } catch {
    return null;
  }
}

/** The scanned pages of a textbook, in order, with their sizes, for the full-screen book reader. */
export async function GET(_req: Request, ctx: RouteContext<"/api/textbooks/[bookId]/pages">): Promise<Response> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
  if (!auth.ok) return Response.json({ error: auth.error }, { status: auth.status, headers: NO_STORE });

  const { bookId } = await ctx.params;
  const listing = listBookPages(bookId);
  if (!listing || listing.pages.length === 0) {
    return Response.json({ error: "This book has no scanned pages." }, { status: 404, headers: NO_STORE });
  }
  return Response.json(
    {
      title: listing.title,
      indexPage: contentsPage(listing.pages[0]?.url) ?? 4,
      pages: listing.pages.map((p) => ({ n: p.n, url: p.url, ...(webpSize(p.file) ?? { w: 992, h: 1404 }) })),
    },
    { headers: NO_STORE },
  );
}
