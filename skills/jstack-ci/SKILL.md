---
name: jstack-ci
description: "Set up automated checks when requested, or repair slow, flaky, costly or incomplete continuous integration (CI), including GitHub Actions. Do not add CI to routine builds."
---

# Make failures worth acting on

Identify a change that should have been stopped and the earliest point that could have caught it. Map local tests, pull request checks, merge requirements and release checks. If a regression slipped through, distinguish a missing test from a test that never ran or whose failure was ignored.

Keep the simplest set of checks that protects the real release path. Make the failing command and useful error easy to find and reproduce locally. Use the project's locked dependencies and supported runtimes. A narrower selection is useful only if a change to a shared dependency, configuration or generator still runs every affected check.

Treat code under review as untrusted. Use minimal job permissions, keep secrets and privileged runners away from untrusted builds, and separate verification from publishing. Check what a workflow change will trigger before pushing. Avoid printing credentials or uploading private fixtures in failure reports.

For speed, measure queue time, setup, execution and the wait until the first useful error. Parallelize independent jobs within capacity. Key caches on relevant inputs, including platform and tool versions. Bound stuck jobs. Cancel obsolete branch checks only where interruption is safe, never halfway through a release. For larger changes use [performance measurement](../jstack-perf/SKILL.md).

Reproduce an intermittent failure before adding retries. Check test order, clocks, shared state, service readiness and runner differences. Keep the first failure visible. A green rerun alone does not identify the cause.

Prove the check accepts a good revision and rejects a representative defect in a throwaway copy. Remove the deliberate defect. Verify triggers, selected jobs and required outcomes on the actual CI service when authorized. If only local validation was possible, identify the unverified remote behavior. Finish implementation through [build](../jstack-build/SKILL.md).
