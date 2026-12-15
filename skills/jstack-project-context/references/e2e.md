# End-to-end checks with e2e

Use this when the project uses the `e2e` package or it fits a gap in
the existing tests. Keep working suites. Reuse their fixtures, sign-in
helpers and locators.

## Configuration

Run the project's installed version through its package manager, such as
`pnpm exec e2e` or `bunx e2e`. Use `e2e guide` and `e2e guide <topic>`
for that version. Full docs ship in `node_modules/e2e/docs/`.

For a new web setup, install `e2e` and `@e2e-dev/web` as development
dependencies. Choose the matching engine for other targets. Check
`e2e init --help` for the installed version. For example:

```sh
pnpm exec e2e init --yes --engine web --gateway none --skills none --mcp none --ci none
```

This leaves skill installation, MCP registration and CI out of setup.
Point the config at the app and replace the example with a real workflow.

For model-driven steps, use the provider adapter and credentials
already approved for the project's test runner. If the runner lacks
credentials, report the model-driven step as unverified.
Keep credentials out of files, logs and reports.

## Proof

Prefer deterministic actions for setup. When using `agent.act`, give
it a specific goal and check the outcome separately with exact assertions.
For a report, check each value under its intended header, not just that
the value appears somewhere on the page.

Confirm this run's build owns the target and is ready. Run the affected
test with `e2e run --no-cache <test-file>` for live proof. Keep output
separate by run so old screenshots or another run's report can't be
mistaken for the result.

If a check fails, distinguish a product defect from a stale expectation,
a broken test or an unavailable dependency. Don't claim a path passed
because a different one worked.
