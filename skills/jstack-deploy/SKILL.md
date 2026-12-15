---
name: jstack-deploy
description: "Use when deploying, releasing, rolling back, recovering a live service or before a push or merge that triggers a deployment."
---

# Deploy

Deliver the intended version to the intended environment
and prove that it works there.

## Release settings

Read the project's `AGENTS.md` and relevant operations
documentation. Confirm the provider, environment, current
version and deployment triggers against the repository
and live provider settings.

Follow the project's established merge, deployment and
recovery preferences. Correct outdated information.

A push or merge that triggers a deployment carries the
same consequences as deploying directly.

"Full send" includes an authorized automatic deployment
on merge. It doesn't override separate deployment approval
requirements. Get my confirmation before irreversible actions or
paid use.

## Deployment

Understand what will change, what depends on it and
how to recover if something goes wrong.

Account for migrations, configuration, external services,
existing clients and changes that rollback cannot reverse.

Establish the current live behavior and complete the
applicable release checks. Verify backups before migrations.

Use the project's release mechanisms. Sequence changes
to preserve availability and data integrity.

## Verification

Confirm the intended version is live and exercise the
affected functionality as a user would.

A successful deployment, passing tests or healthy service
alone isn't proof.

Compare behavior against the previous state. Monitor the
release in proportion to its risk, including failures that
may only appear under real usage or sustained load.

## Recovery

When production breaks, prioritize restoring service and
limiting damage. Choose the safest effective intervention,
whether rollback, a forward fix or another recovery action.

Use [Diagnose](../jstack-diagnose/SKILL.md) to establish the cause
and consequences. Restoring service doesn't necessarily
resolve the underlying problem.

Use [Build](../jstack-build/SKILL.md) to implement, prove and
independently review the permanent repair.

When the project authorizes automatic repairs, ship the fix
and verify recovery without waiting for another approval.
Otherwise, complete the work up to the first action that
requires my approval.

Permission to roll back doesn't automatically authorize
a new release.

## Completion

Demonstrate what's live, what works and any meaningful
remaining risks. Explain recovery options where relevant.
