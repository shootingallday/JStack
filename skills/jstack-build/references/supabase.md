# Supabase (CLI 3.4.0, supabase-js 2.119, checked 2026-11-27)

## Writing it

- **Keys are `sb_publishable_...` in anything shipped and `sb_secret_...` only on servers.** The `eyJ...` `anon` and `service_role` keys go away in early 2027.
- **New `public` tables still grant everything to `anon` and `authenticated`,** and a policy doesn't take a grant back. Each table's migration enables RLS, revokes, grants back what's needed, then adds policies. A missing grant raises `42501` before any policy runs.
- **Server code checks the user with `supabase.auth.getClaims()`;** `getSession()` trusts a forgeable cookie.
- **List reads stop at 1,000 rows with no error:** page with `.range()` or aggregate in SQL.
- **Edge Functions use `withSupabase({ auth: 'user' | 'secret' | 'publishable' | 'none' }, ...)`** from `npm:@supabase/server@^1`. `ctx.supabaseAdmin` bypasses RLS: filter it by the `ctx.userClaims` id. Limits: 2 s CPU, 256 MB, 150 s to first response, no native multithreaded libraries; finish after responding with `EdgeRuntime.waitUntil`.
- **Serverless and edge code uses the transaction pooler on port 6543 with prepared statements off;** long-running servers use direct or the session pooler; migrations use direct.
- **For many subscribers on the same rows, consider Broadcast from a trigger** (`realtime.broadcast_changes()`) over Postgres Changes.

## Working on it

- **One local Supabase per worktree with stack mode:** `[experimental] stack = true` in `supabase/config.toml`, the fixed `port` keys deleted, URLs and keys read from `supabase start --output-format json`. Stack mode keys on folder plus git branch, so clean up with `supabase stack list` and `supabase stack destroy --stack-id <id>`.
- **`--runtime native` runs without Docker** on Linux and Apple silicon, not Windows.
- **CLI v3 targets the local stack;** `--remote` for the hosted one. Rename an `[inbucket]` section to `[local_smtp]`. Without stack mode, `supabase start -x studio,imgproxy,logflare,vector,mailpit`.
- **Local background tasks need `[edge_runtime] policy = "per_worker"`.**
