---
name: jstack-pr
description: "Use when opening, updating, monitoring or merging a pull request, before making Git history public or when completed work is ready to ship."
---

# PR

The builder owns the PR through the requested final state. Opening it
doesn't hand off responsibility for fixes.

## Prepare

Check the full diff against the target branch, the evidence for the
agreed outcome and the independent review. Keep unrelated changes,
secrets and private information out. Use [Deploy](../jstack-deploy/SKILL.md)
before a push or merge that triggers a release.

Use T3 to open or update the branch's GitHub PR. Link the GitHub issue
from [Build](../jstack-build/SKILL.md). Use `Closes #123` when this PR completes
the issue on merge into the default branch. For partial work, reference
the issue without closing it. Only the finishing PR should close it.

Link the issue and PR in T3. Keep the issue, PR and evidence on GitHub
in sync with the proof in the main T3 thread. Don't create a second
issue to fix a missing link.

## Present

Title the PR with the outcome for me. Start the body with a recommendation
independent of the review score: **Ready to merge**, **Waiting on
verification** or **Your decision needed**. Say what's missing if it
isn't ready. Keep this current as checks, reviews and decisions change.

End the PR body with one line like `Made with <model and version>`. Credit each
model that wrote part of the diff once. Use short names and versions,
separated by commas. Check which models actually ran, not the defaults.
Exclude models that only reviewed, coordinated or filed the PR. On
updates, keep earlier credits while their work remains in the diff.

On GitHub, keep one PR label per credited model in sync with that line.
Use `model:` plus the lowercase name and version with spaces replaced
by hyphens. Create a missing label when authorized. Use the same color
across versions of a model family.
Remove stale model credits from the PR only. Preserve unrelated labels.
If permissions block labeling, keep the footer and report the gap.

Use these Markdown headings in order. Omit irrelevant sections.

- `## Proof`: Show the result as I'd experience it. Compare like with
  like, before then after. For new behavior, demonstrate it working.
  Create a focused demo when it makes the result easier to judge.
  Distinguish measured results, estimates and checks still due after deploy.
- `## Merge danger`: Explain what could go wrong, the harm before anyone
  notices and how to recover. Reversible doesn't mean low risk.
- `## Why`: The problem or opportunity in my words.
- `## What changed`: What works differently, why this approach won over
  meaningful alternatives and what it costs us.
- `## Review`: Show [Council](../jstack-council/SKILL.md) scores by round and
  separate verdicts in a table. Summarize important findings and resolutions.

Under `## Proof`, use a Markdown table with `Measure | Before | After`
for numerical comparisons. Include units. Show proof in the main T3 thread.
Attach sanitized screenshots and videos on GitHub only when supported
and appropriate for the audience. Keep private evidence local. Label each
pair by scenario and Before or After so I can inspect either one.

Keep the current revision's proof prominent on GitHub and in T3.
Distinguish older evidence worth keeping from current results. Check
that links and attachments work for their intended audience.

## Own the checks

Read existing feedback, checks and conflicts before relying on T3's
`watch_pull_request`. Use it while waiting for checks or reviews and for
later feedback on open PRs where supported. A notification isn't approval.

Investigate CI, lint and bot failures. Distinguish defects from flaky
checks, infrastructure failures and unrelated problems. Fix proven
issues, resolve conflicts and answer incorrect findings with evidence.
Rerun a failed job when the evidence warrants it. Treat style suggestions
as advisory. Don't weaken checks or bypass protections.

After fixes, recheck affected behavior, get independent review of code
changes and refresh the proof. Push and check the new revision. Continue
until ready or genuinely blocked. No reported CI isn't a passing CI run.

## Finish

Follow my instruction first. Full stop leaves the PR open and ready with
auto-merge off. Full send merges when ready. Otherwise follow project
policy, leaving it open with auto-merge off if no preference is set.
Respect separate approvals for global instructions and deployments.
Get my confirmation before irreversible actions or paid use.

Before merging, confirm the latest revision is reviewed, checks are
satisfied, feedback is addressed and the branch is mergeable. Pass that
revision as `expectedHeadSha`. If it changes, reassess before merging.

Read back the PR and check the issue's state on GitHub. Queued isn't
merged. Tell me what changed, show the strongest evidence and link the
PR and issue on GitHub. Follow through on deployment and
[Cleanup](../jstack-cleanup/SKILL.md) as applicable. Leave thread settlement
to me.
