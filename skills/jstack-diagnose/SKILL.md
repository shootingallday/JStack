---
name: jstack-diagnose
description: "Investigate a failure, intermittent bug, wrong result or surprising behavior. Explain why it happens and what else it affects; edit only for a repair request."
---

# Find the first wrong result

Separate the observation from the explanation. “The export skipped rows” is evidence to investigate. “The database dropped them” is one theory.

1. Recover the relevant conditions: version, input, permissions, timing, environment and any recent change. Check the expected behavior against a requirement or known good example. Preserve useful traces before retrying or resetting state. Remove private values from shared evidence.
2. Follow one failing case across boundaries. For a missing order, check whether it was stored, selected, returned, transformed and written. Compare a passing case. Narrow the interval between the last correct value and the first wrong one.
3. Make competing explanations predict different results. If the missing item reappears after a sort change, does the next item disappear at the same page boundary? Vary one condition at a time. Restore the original condition to check that the failure returns. For races, record event ordering and test a controlled delay in isolation.
4. Follow the damage forward. Identify affected versions, users, saved data, derived files and jobs. A corrected export may still leave yesterday's report wrong. Distinguish safe retries from operations that would duplicate effects.

If the problem only happens elsewhere, say which condition you could not match. Use narrowly scoped observation rather than broad logging of private data. For a consequential or disputed diagnosis, get an [independent challenge](../jstack-council/SKILL.md).

Report the cause, evidence, extent and remedy. Label an unconfirmed lead and name a test that could disprove it. Separate immediate relief, permanent correction and repair of past results. If asked to fix the problem, continue with [build](../jstack-build/SKILL.md), using the original failing case to prove the repair. Otherwise end with the explanation.
