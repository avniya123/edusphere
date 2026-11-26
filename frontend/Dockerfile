# syntax=docker/dockerfile:1.7
#
# EduSphere web app (Next.js 16, App Router). Build context: ./frontend (see .dockerignore).
# Node 24 (built-in `node:sqlite`, no flag; Node 22.13+ would also work) matches the README.
#
#   docker build -t edusphere-web:local .
#   docker build --target source -t edusphere-web-source:local .   # used by the curriculum-export job
#
# public/textbooks (scanned SCERT pages, ~567 MB) is excluded from the build context and mounted
# read-only at run time (docker-compose.yml), so the image stays small and books can be updated
# without a rebuild.

ARG NODE_IMAGE=node:24.22.1-bookworm-slim

# ---------------------------------------------------------------- dependencies (incl. dev, for the build)
FROM ${NODE_IMAGE} AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# ---------------------------------------------------------------- full source tree
# Also the image for `node scripts/export-curriculum.mjs` (needs src/ + jiti from node_modules).
FROM deps AS source
ENV NEXT_TELEMETRY_DISABLED=1
COPY . .

# ---------------------------------------------------------------- production build
FROM source AS builder
ARG NEXT_PUBLIC_ENABLE_DEMO_QUICK_LOGIN=false
ENV NODE_ENV=production \
    NEXT_PUBLIC_ENABLE_DEMO_QUICK_LOGIN=${NEXT_PUBLIC_ENABLE_DEMO_QUICK_LOGIN}
# `npm run build` = `next build --webpack`. Drop the build cache so it is not copied into the runtime image.
RUN npm run build && rm -rf .next/cache

# ---------------------------------------------------------------- runtime-only node_modules
FROM ${NODE_IMAGE} AS prod-deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund

# ---------------------------------------------------------------- runtime
FROM ${NODE_IMAGE} AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    EDUSPHERE_ROOT=/app \
    EDUSPHERE_DB_PATH=/app/data/edusphere.db

# `next start` loads next.config.ts (transpiled by Next's bundled SWC) and tsconfig.json paths.
COPY --from=prod-deps --chown=node:node /app/node_modules ./node_modules
COPY --chown=node:node package.json next.config.ts tsconfig.json ./
COPY --from=builder --chown=node:node /app/.next ./.next
COPY --from=builder --chown=node:node /app/public ./public

# Writable SQLite directory (the `web-data` named volume in compose; a new named volume copies
# this node:node ownership) and the textbook mount point.
RUN mkdir -p /app/data /app/public/textbooks \
    && chown node:node /app /app/data /app/public/textbooks

# Start-up guard: `${VAR:?}` in compose only rejects an empty value, but .env.example and the README
# ship public placeholder secrets. A known secret means forgeable session cookies and derivable
# offline-textbook keys (offline-keys.ts falls back to the session secret), so refuse to start.
COPY --chown=node:node <<"EOF" /app/docker-entrypoint.mjs
const PLACEHOLDERS = new Set([
  "change-this-to-a-long-random-secret-before-production",
  "replace-with-32-plus-char-random-secret",
]);
const GENERATE = `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`;
const problems = [];
const session = (process.env.EDUSPHERE_SESSION_SECRET ?? "").trim();
if (PLACEHOLDERS.has(session)) {
  problems.push("EDUSPHERE_SESSION_SECRET is still the published placeholder from .env.example / README.");
} else if (session.length < 32) {
  problems.push("EDUSPHERE_SESSION_SECRET must be at least 32 random characters.");
}
const offline = (process.env.EDUSPHERE_OFFLINE_SECRET ?? "").trim();
if (offline && PLACEHOLDERS.has(offline)) {
  problems.push("EDUSPHERE_OFFLINE_SECRET is a published placeholder.");
} else if (offline && offline.length < 32) {
  problems.push("EDUSPHERE_OFFLINE_SECRET is set but shorter than 32 characters, so it would be silently ignored.");
}
if (problems.length) {
  for (const p of problems) console.error(`[edusphere] ${p}`);
  console.error(`[edusphere] Set a value in .env, e.g. generated with: ${GENERATE}`);
  process.exit(1);
}
EOF

USER node
EXPOSE 3000

ENTRYPOINT ["/bin/sh", "-c", "node /app/docker-entrypoint.mjs && exec \"$@\"", "docker-entrypoint"]
CMD ["node", "node_modules/next/dist/bin/next", "start", "-H", "0.0.0.0", "-p", "3000"]
