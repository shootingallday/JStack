# Next.js (16.4.5, App Router, Turbopack, checked 2026-11-27)

The installed version's full docs are in `node_modules/next/dist/docs/` (16.2+), newer than your training: read them before using an API. Keep the `AGENTS.md` line `create-next-app` writes about them.

## Writing it

- **`cacheComponents: true` and `partialPrefetching: true`,** the default for new apps from 16.4.
- **Nothing is cached unless marked.** `'use cache'` with `cacheLife(...)`, `cacheTag(...)` when a write must clear it, then `updateTag` or `revalidateTag`. Move every `unstable_cache` to `'use cache'`: mixing the two leaked data across tenants. A `'use cache'` key is its arguments plus everything it closes over, so pass only ids and read a tenant or user id only from the arguments. Run 16.4.5 or later for the November 2026 cross-tenant fixes.
- **Each request-time read** (`cookies()`, `headers()`, `searchParams`, uncached queries) sits in its own small `<Suspense>` child; per-user data that should prefetch uses `'use cache: private'`.
- **`connection()` before `Date.now()`, `Math.random()` or a synchronous database read** that must be fresh; without it the value is computed once at build.
- **`export const ensureStatic = 'navigation'`** on a layout fails the build when a page under it renders per request.
- **`await navigation()`** in a part that should wait for a real click rather than prefetch.
- **The proxy file is `proxy.ts`,** on Node.js. Error boundaries use `catchError`.

## Working on it

- **One `next dev` per worktree on its own `--port`.** A second one in the same worktree prints the running server's PID, port and URL from `.next/dev` and exits: reuse it.
- **Long sessions:** `experimental: { turbopackGc: true, turbopackLazyDynamicImports: true }`.
- **`next build` no longer lints;** run oxlint or Biome. It type-checks with TypeScript 7 once `typescript@^7` is installed.
- **`next analyze`** snapshots bundle size to diff; `next analyze export` writes JSON.
- **`instant()` from `@next/playwright`** fails when a navigation stops showing content at once.
- **Upgrade with `npx next@canary upgrade --agent=latest`,** which hands you that version's codemods.
