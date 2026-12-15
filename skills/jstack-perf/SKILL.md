---
name: jstack-perf
description: "Use when improving or investigating speed, responsiveness, throughput, resource use, scalability or computational cost."
---

# Perf

Measure a representative workload before making changes.
Measure the outcome I care about end to end, not just the part you optimize.
For development tooling, see [Setup](../jstack-setup/SKILL.md) for worktree and cache guidance.

Find what limits performance. Challenge the architecture, including whether
the work needs to happen at all. For major optimizations, estimate the
practical limit from measurements and explain what sets it.

When the potential gain warrants it, have agents build competing approaches
in parallel across available machines. Each hands its runnable version back
to the main thread as soon as it's ready. The main thread runs the baseline
and alternatives one at a time on the same machine with the same workload.

Use `t3_environment_read` to choose a quiet machine and check for competing
load during timing. Measure CPU, memory and relevant I/O by PID for the
workload and its child processes. Repeat comparisons if unrelated activity
distorted the results.

Verify the work still produces the intended results. Make trade-offs within
the project's constraints. Bring significant compromises in correctness,
user experience, capabilities or operating cost to me before accepting them.

Keep the original target. If it's unmet, show what stands in the way and
what could change that. Without a target, pursue substantial gains until
further improvement no longer justifies the effort or complexity.

Show representative before and after results, including failures and
meaningful trade-offs. Distinguish real gains from normal variation.
Explain what changed and what still limits performance.

Use [Build](../jstack-build/SKILL.md) for implementation and delivery.
