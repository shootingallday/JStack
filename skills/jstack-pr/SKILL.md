---
name: jstack-pr
description: "Prepare, open, revise, monitor or merge a pull request (PR). Use for a local review handoff when the project does not use a code host."
---

# Deliver a reviewable change

Check the requested endpoint: local patch, open pull request or merged change. Without authorization to publish a branch or open a PR, prepare the summary locally. If a PR is authorized but a merge is not, leave it open with automatic merging off.

## Prepare

Check the repository, audience, target branch, complete diff and commit identities. Look for unrelated edits, private data and secrets in history, logs, links and attachments. Confirm [review](../jstack-council/SKILL.md) covers what will ship. Before any push or merge that could start a release, check [deployment](../jstack-deploy/SKILL.md).

Use the project's connected host tools, preferably T3 Code's PR tools where available. Update the existing branch PR rather than opening a duplicate. Link the issue and PR to the task where supported. On GitHub, use a closing reference such as `Closes #42` only when merging into the default branch should finish that issue. For partial work, link it without closing it.

## Write for the next decision

Title the change by the result. Begin with a recommendation and what, if anything, prevents merge. Follow the project template. Cover:

- **Proof:** Show a real user action and observed result. Include representative before and after measurements with units, or a focused visual for interface changes. Distinguish local evidence from live verification.
- **Risk:** What could fail, who would notice and how to recover.
- **Reason and scope:** Why this approach, the important trade-off and any intentional limits.
- **Review:** Record verdicts and scores by round, key objections and how they were resolved. Keep evidence current as the branch changes.

Credit the models that actually wrote changes still in the diff, once each. Check run details for names and versions. Do not infer authorship from a configured default, or count review and coordination as writing. If a version is unknown, say so. Retain earlier contributors while their work remains. End the PR body with a line like `Made with <model and version>, <model and version>`.

On GitHub, match the footer with one `model:` label per credited model, lowercasing the name and version and replacing spaces with hyphens. Use existing labels or create missing ones when authorized. Remove obsolete model labels only from this PR. Keep unrelated labels. If labeling is unavailable, retain the footer and note the gap.

## Follow through

Read checks, merge conflicts and reviewer comments on the latest revision. Use host notifications or T3's watch feature while waiting, where available. Investigate failures rather than rerunning until green. Distinguish missing checks from passing ones. Fix confirmed problems, respond to incorrect findings with evidence, and recheck and independently review changed code.

Before an authorized merge, confirm the exact reviewed commit is still current and all project requirements are satisfied. Use an expected commit guard where supported. If the revision changes, check again. Verify the host's final state, including linked issues: a queued merge is still pending. Report the result and link the review. Follow any release through verification and [clean up](../jstack-cleanup/SKILL.md).
