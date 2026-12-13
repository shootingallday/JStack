---
name: jstack-council
description: "Get an independent review of code, a plan or a diagnosis. Use for a second opinion, a request to challenge an approach, or the review step of a build."
---

# Ask someone who did not build it

Independence comes from a fresh investigation. A separate Codex session can review Codex work. Do not continue the builder's conversation under the title of reviewer.

## Arrange the review

Check what this host can run and what the user allows. Start with one fresh reviewer. If requested or valuable for distinct risks, use several with separate briefs and no access to each other's first verdict. A new Task is independent only if it doesn't inherit the builder's discussion or verdict. Honor any restriction on models or where code may be sent.

Use a new review task without inherited conversation where available. Include the goal, acceptance examples, constraints, exact revision or working changes, comparison base and how to run checks safely. A new checkout may omit uncommitted changes; confirm the reviewer sees the right files. Leave out the builder's preferred verdict. For a design, supply the decision and competing options instead of a diff.

If there is no way to launch a fresh reviewer, finish local checks and label the independent review outstanding. Give the user a short brief they can paste into a fresh, authorized session. A self-check, timeout or unavailable provider does not count as an independent opinion.

## Reviewer brief

> Inspect the change without editing it. Predict what a user should see, then try to disprove that prediction with realistic inputs in isolation. Check the full change against its base, including tests, error paths and what could break elsewhere. Look for a simpler way to satisfy the same need. For each distinct problem, give the location, reproduction or trace, likely impact and smallest credible remedy. Lead with the highest risk. Separate optional suggestions from defects. State what you could not check.

For code, request a **ready** or **needs changes** verdict plus a score out of ten with reasons for deductions. A small proven issue can lower the score without blocking release. For an investigation, ask what evidence would overturn the leading explanation instead.

## Resolve disagreements

Check the evidence, even for a unanimous verdict. Test objections, correct factual errors and explain any disagreement. For review-only requests, return findings without changing the work. During implementation, repair demonstrated defects, rerun affected checks and get a fresh assessment of changes and unresolved objections. Include the earlier evidence and responses on recheck.

Report each round's verdicts, scores, important findings and resolutions. Do not average away a blocker or silently substitute a reviewer the user required. Stop when the agreed bar is met. If the review budget runs out or no new evidence can settle a dispute, expose the unresolved risk rather than claiming approval.
