---
name: jstack-ci
description: "Use when asked to set up CI or GitHub Actions, or when improving existing workflows that are slow, costly, unreliable or missing regressions."
---

# CI

Protect the project from meaningful regressions. Make failures visible
soon enough for agents to act on them without routinely waiting on CI.

Explain continuous integration (CI) to everyone: it runs checks
automatically on changes and reports failures before they reach users.
Recommend an inexpensive setup when useful. Enable CI only with my
approval. Confirm any paid use with me first.

Use available, trusted runners. Keep secrets and privileged runners away
from untrusted builds. Queue pressure changes where checks run, not what
they cover. Keep style checks advisory. Never weaken, skip or silence
a failing check to pass.

Choose checks around what could realistically break and the consequences
of missing it. Account for what local checks, merge checks and deployment
already cover. Replace an ineffective workflow when that's simpler than
patching it.

Optimize both time to useful feedback and total time. Measure where time
and money go, including queueing and setup. Run independent checks in
parallel when worthwhile, cancel superseded PR runs and bound stuck jobs.
Reuse results only when the inputs and conditions that matter still match.

Prove working code passes and representative failures get caught in
isolation. When selecting checks by what changed, verify affected work
still gets tested. Validate the workflow on real CI runs.

When a regression slips through, find out why. Improve the protection
where worthwhile rather than automatically adding another test.

Use [Perf](../jstack-perf/SKILL.md) for substantial performance work and
[Build](../jstack-build/SKILL.md) for implementation and delivery.
