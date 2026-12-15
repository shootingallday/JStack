# Bun with Hono (Bun 1.4.5, Hono 4.13.23, checked 2026-11-27)

## Writing it

- **Serve with `export default { fetch: app.fetch, idleTimeout: 30, maxRequestBodySize: 1_048_576 }`.** Bun's defaults are a 10 s idle timeout and a 128 MB body cap.
- **SSE and long streams call `getBunServer(c).timeout(c.req.raw, 0)`** (from `@hono/bun`), or Bun closes a quiet stream at `idleTimeout`.
- **Routes as one chain per feature** (`new Hono().get(...).post(...)`, mounted with `app.route`), handlers inline and `async`, so `typeof app` carries every route's types to `hc`.
- **`sValidator("json", schema)` with the fields the handler needs required.** A request without `Content-Type: application/json` parses as `{}`, which an all-optional schema waves through.
- **Auth in a global `app.use("*", ...)` or inside the handler.** Hono had seven path-confusion bypasses of path-scoped middleware from September to November 2026; stay on the newest 4.13.x.
- **Built-ins before packages:** `Bun.sql`, `bun:sqlite`, `Bun.password`, `Bun.S3Client`, `Bun.redis`, `Bun.cron`. `Bun.sql` takes values only through its tagged template (`` sql`INSERT INTO users ${sql(rows)}` ``); its pool `max` defaults to 10. `bun:sqlite` opens with `{ strict: true }` so a missing parameter throws instead of binding null.
- **Under `[run] bun = true`, `node` no longer loads `.env`:** scripts call `bun file.ts`.

## Working on it

- **`bun run`, not `npm run`,** with `[run] bun = true` in `bunfig.toml`.
- **Packages once per machine:** `[install] linker = "isolated"` and `globalStore = true`. Keep Bun's cache on the same volume as the worktrees.
- **Run `bun install` when creating a worktree.**
- **Server dev loop on `bun --hot`, not `--watch`.**
- **A page plus a small server is one `Bun.serve`** with the page as an HTML import (`routes: { "/": page }`), built with `bun build <page>.html`.
- **`[run] noOrphans = true`** so a dev server dies with its shell; check it against T3's process handling first.
- **`bun run --parallel dev:api dev:web`** over concurrently.
- **Big RPC apps export the client type once:** `const client = hc<typeof app>(""); export type Client = typeof client`.
- **Profiles an agent reads:** `bun --cpu-prof-md`, `--heap-prof-md`. **Dependency bumps:** `bun pm diff <pkg>` lists new install scripts and new `child_process`, `fs`, `net` or `vm` imports.
- **If startup is slow,** check whether `bun` on PATH is a shim.
