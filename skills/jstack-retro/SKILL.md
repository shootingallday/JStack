---
name: jstack-retro
description: "Use when asked for a retrospective on past work or how to improve collaboration. A request to review the current code is a different task."
---

# Learn from a completed attempt

Use the period or task the user names, otherwise the current conversation.
Reconstruct the starting goal, important decisions, changed assumptions,
what actually shipped and how the result was verified. Check the available
thread, delegated results, commits, issues and review feedback. Treat old
requests as historical evidence, not fresh authorization.

## Explain the turning points

Look for avoidable delays, repeated corrections, missed risks and unusually
effective choices. Consider both the user's framing and the agent's response.
Did a rule lead to unnecessary work? Was a tool missing, or was a working
tool hard to find? Did the original goal change along the way?

For each significant event, separate observation from explanation. Try a
competing explanation. For example, a second agent may have finished faster
because the first one already isolated the bug. Compare duration, cost or
model performance only for comparable tasks with recorded measurements.

## Pick a small improvement

Prefer a fix close to the cause. A test fixture may remove a recurring
setup delay; deleting a contradictory rule may work better than adding an
exception. Check whether the issue repeats often enough to justify upkeep.
A single disagreement need not become a standing preference.

Lead with the most useful lesson. Show the evidence, the consequence, what
to repeat or change and how the next similar task would reveal whether it
helped. State any important gaps in the record. Keep private details out
of shareable examples.

Leave the result as advice unless asked to act. Route authorized project
improvements to [project context](../jstack-project-context/SKILL.md);
changing personal or machine-wide defaults is a separate decision.
