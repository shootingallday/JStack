---
name: jstack-deploy
description: "Prepare or perform a release, recover a live service, roll back a version, or assess a push or merge that automatically deploys."
---

# Release and recover

## Before changing a live system

Identify the target account, environment, running version, proposed artifact and audience. Compare the project's instructions with actual release triggers and provider state. A branch push can change a live site. Check authority for that effect before the push. Keep separate approval requirements for deployment, public distribution and irreversible actions. When authority is unclear, finish safe preparation and explain the exact decision needed.

Record a baseline for the user action being changed and relevant errors or latency. Check dependencies, configuration, clients still running older versions and data migrations. Choose a signal that would stop rollout and a recovery action. Confirm that backups can be restored before putting data at risk. Reverting code cannot recover deleted records or retract a sent notification.

## Deliver and prove

Use the project's supported release process. Prefer a small initial audience where practical. For schema changes, introduce compatible structures before switching readers and writers. Verify the data transition before retiring old structures. Keep destructive steps separate from reversible ones.

Check which revision is actually serving requests. Exercise the changed journey in the target environment with authorized, safe test data. For a download, inspect the returned file rather than the status page. Compare with the baseline and watch for delayed failures such as a growing job queue. A healthy process can still serve the wrong version.

## When the release goes wrong

Limit further harm first. Within authorized actions, choose the safest effective option: pause rollout, disable the affected feature, revert to a compatible artifact or deliver a correction. Check for migrations that prevent old code from reading new data. Permission to revert does not grant permission for a different release.

Verify recovery through the same user action and check queued or partially written work. [Trace the cause](../jstack-diagnose/SKILL.md), determine which data needs repair and use [build](../jstack-build/SKILL.md) for a lasting fix. Report the live version, observed behavior, outstanding impact and any recovery decision still needed.
