# Redis (Open Source 8.10, checked 2026-11-27)

- **Redis 8.4 to 8.8 commands replace the old scripts:** a lock is `SET lock:<n> <token> NX PX <ms>`, freed with `DELEX lock:<n> IFEQ <token>` and extended with `SET ... IFEQ <token> PX <ms>`; `MSETEX` sets many keys with a TTL; a windowed rate limit is one `INCREX k BYINT 1 UBOUND <limit> EX 60 ENX`; stream workers take dead workers' entries with `XREADGROUP ... CLAIM <min-idle-ms>` and hand one back with `XNACK`. On Valkey, Upstash or ElastiCache check first, and fall back to a Lua release script and `XAUTOCLAIM`.
- **TypeScript client:** `Bun.redis` under Bun (no Cluster or Sentinel), `node-redis` under Node; Redis replaced `ioredis` with it.
- **One memory-only server per worktree** (`redis-server --port <n> --save "" --appendonly no`), or a key prefix per worktree: a test's `FLUSHALL` on a shared server wipes every agent's data.
- **On Windows, Redis 8 runs in Docker or WSL;** there is no Windows build. On Linux, check transparent huge pages when Redis persists to disk.
- **A slow instance:** `HOTKEYS` and `SLOWLOG GET` first.
