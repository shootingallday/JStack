---
name: jstack-build
description: "Use when the user asks to build, implement, change or fix something, or to work on an existing issue."
---

# Build

Take the request, issue or agreed proposal through to a mergeable PR.

At the start of every implementation, including small fixes, the main
agent finds and reuses the relevant GitHub issue or creates one before
editing. Check existing links and work in progress first. Delegates
working on the same outcome share the issue. Link it in T3 Code.

Record the intended outcome, how to prove it and any material decisions
or constraints. Link the branch and PR as they become available. Update
the issue when something changes how to finish or resume the work, not
after every step. Tracking adds no separate planning or approval round.

Reassess existing requirements against current evidence. When continuing
existing work, read the issue and latest handoff, check the actual branch
and PR, preserve unfinished changes and avoid competing with another agent.

Return to [Discovery](../jstack-discovery/SKILL.md) when new evidence materially
changes the intended outcome or reveals a decision that belongs to the
user. Implementation difficulty alone is not a reason to reopen discovery.

Deliver and prove the agreed outcome. For stack-specific pitfalls and
measurements, consult the relevant [engineering notes](references/README.md).
Check them against this project's versions and workload.

Keep relevant project knowledge and capabilities current in the same
change. Use [Project Context](../jstack-project-context/SKILL.md) when the work
introduces new complexity, invalidates existing guidance or exposes a
missing capability.

Every code change receives independent review through
[Council](../jstack-council/SKILL.md). Address proven findings and revalidate
affected behavior.

Use [PR](../jstack-pr/SKILL.md) to present and ship the work according to the
project's merge and deployment preferences and the user's instructions.

Opening a PR isn't completion. Own the work until the PR is ready to
merge, including resolving issues raised after opening it.

Use [Cleanup](../jstack-cleanup/SKILL.md) to release resources no longer needed.

Done when the agreed outcome is demonstrated, independent review is
satisfied and the PR has reached the requested state.
