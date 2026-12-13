---
name: jstack-orchestrate
description: "Use to coordinate parallel work, split a feature across agents, investigate competing explanations or compare independent approaches. Skip for a single short sequence."
---

# Coordinate one outcome

Keep the user's decisions, progress and final result in the original thread.
Name the outcome and the test that will settle it. Separate tasks that can
make progress without waiting for each other's results. Count coordination
and merge time: a single edit with one owner rarely needs a team.

## Find a useful split

For example, to fix a lost shopping cart, one worker can reproduce the loss
across refresh and sign-in while another traces which request writes the cart.
Give one owner the eventual fix. If two designs compete, give both the same
inputs and acceptance test, keep their results separate, then compare. Don't
combine two implementations just because both took effort.

Check the host's delegation rules, available providers, machine load and any
cost limits. In T3 Code, inspect `orchestrator_capabilities` before using
`delegate_task`. A second provider isn't necessary. Without delegation,
run independent read-only checks together where practical and sequence edits
yourself. Don't describe a second pass by the author as independent review.

## Make boundaries explicit

Give each worker a self-contained brief: desired behavior, relevant inputs and
revision, decisions already made, allowed changes, who owns each shared file,
and what proof to return. Route questions to the coordinator. Keep secrets,
unnecessary personal context and authority to publish out of the brief.

Use separate working copies for competing edits. A new Git worktree starts
from a commit, not pending changes. Confirm it has the inputs it needs. Assign
distinct ports, test storage and build outputs. Run timed comparisons on the
same machine one at a time. Track task IDs and where the work lives.

## Integrate and finish

Use completion notifications where supported. Act on results as dependencies
clear. When direction changes, update affected workers or cancel stale tasks
and confirm they stopped writing before reassigning files. See
[pause](../jstack-pause/SKILL.md) for interruptions.

Read the combined diff, resolve contradictory findings by reproducing the
case and test across the seams. For the cart, verify that a returning user
keeps their items and a different user cannot see them. Send the integrated
change through [independent review](../jstack-council/SKILL.md), then
[release temporary resources](../jstack-cleanup/SKILL.md). Report one result,
including any remaining uncertainty, rather than a list of worker summaries.
