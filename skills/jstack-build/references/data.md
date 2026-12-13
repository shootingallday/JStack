# Data and persistence

Start with an invariant the user would recognize: “Retrying a timed-out import creates one order, not two.” Enforce it at the write boundary, for example with a unique operation key scoped to the account. Test concurrent attempts, cancellation and retry after a lost response. Use synthetic records and separate stores for simultaneous test runs.

## PostgreSQL

Test migrations on a disposable copy shaped like real data. Measure lock waits as well as execution: a fast change waiting for a lock may delay other requests. Use a bounded lock wait and plan a safe retry. For large changes, separate adding a structure, filling it, validating it and retiring the old one. Confirm older clients can operate during rollout.

Compare estimated and actual row counts on representative queries. `EXPLAIN ANALYZE` executes the statement; use an isolated environment for anything with effects. Include write and storage costs when judging an index. For paging, use a unique tie-breaker and test equal values plus an insertion between pages.

## Supabase

Review table grants and row policies separately. Test an anonymous client, the owner and another account using normal client credentials. Administrative access can bypass the very rule being tested. Keep privileged keys server-side and verify identity on the server. Compare expected results with a data set larger than the service's response limit; a successful request can return only the first page.

## SQLite

Check `SELECT sqlite_version()` through the app's own connection. A shell installed on the same computer can use a different library. Verify per-connection settings such as foreign key enforcement on more than one pooled connection. Keep writes short and test competing writers and busy handling.

Use a local file for each test run. For a live database, use a supported backup operation and open the result to verify it. A copy of just the main file can miss committed changes still in the write-ahead log. Do not rely on file synchronization as a transaction protocol.

## DuckDB

Check reader and writer version compatibility on a copy before converting a shared file. Coordinate write ownership across processes. A query that performs well alone can exhaust memory or temporary disk when several run at once. Inspect the query plan for skipped row groups and unnecessary columns. Verify aggregate totals and duplicate keys before and after joins; faster output with duplicated rows is still wrong.

## Redis

Decide what loss or expiry means for each key. Run a cold-cache check and a concurrent miss. Use isolated keys or an independent server; never clear a shared instance for a test. For locks, use an expiring ownership token and an atomic ownership check on release. Test an old worker resuming after another has acquired the lease. Protect the actual write too if stale workers could corrupt data.

For queues, simulate a worker exiting after doing the work but before acknowledgement. Ensure another worker can recover the job without repeating the outcome. Check command support on the deployed service rather than assuming all Redis-compatible hosts behave identically.
