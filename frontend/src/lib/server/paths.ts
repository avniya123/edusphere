import path from "node:path";

/**
 * Repository layout (see README):
 *
 *   <root>/frontend   Next.js app (the process working directory in dev and `next start`)
 *   <root>/backend    Python AI / video services
 *   <root>/data       SQLite DB, RAG index, scene scripts, textbook text, lesson videos, source PDFs
 *
 * `EDUSPHERE_ROOT` overrides the root (the Docker image sets it to /app, where the app is not nested).
 */
export function repoRoot(): string {
  const configured = process.env.EDUSPHERE_ROOT?.trim();
  if (configured) return path.resolve(/*turbopackIgnore: true*/ configured);
  return path.resolve(/*turbopackIgnore: true*/ process.cwd(), "..");
}

export const dataDir = (...parts: string[]): string => path.join(repoRoot(), "data", ...parts);

export const backendDir = (...parts: string[]): string => path.join(repoRoot(), "backend", ...parts);

/** A user-supplied path from the environment: absolute stays as-is, relative is taken from the repo root. */
export const fromRoot = (configured: string): string =>
  path.isAbsolute(configured) ? configured : path.join(repoRoot(), configured);
