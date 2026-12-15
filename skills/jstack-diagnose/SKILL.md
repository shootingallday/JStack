---
name: jstack-diagnose
description: "Use when investigating a bug, failure or unexpected behavior whose cause isn't clear."
---

# Diagnose

Explain why the observed behavior differs from what was expected.
Investigate the conditions under which it happened. Failing to reproduce
it elsewhere doesn't disprove it.

Trace the symptom back to where things first went wrong. Follow the
cause forward to find what else it affected, including existing data
and previous results. Explain what needs correcting or rerunning.

For broad investigations, group related parts and have a few agents
investigate them in parallel. Reconcile their evidence and check for
failures in how the parts interact.

Test what would distinguish competing explanations. Changing only the
suspected cause and seeing the failure appear and disappear is strong
evidence. Consider [Council](../jstack-council/SKILL.md) for an independent
challenge when explanations still compete or being wrong would be costly.

Explain the cause, impact, evidence and recommended fix. Separate a
temporary recovery from a lasting fix. If the cause is still uncertain,
say what the strongest lead is and what would confirm or rule it out.

When asked why, answer the question. When asked to fix it, continue
through [Build](../jstack-build/SKILL.md).
