---
name: jstack-project-context
description: "Simplify how people and agents work in a project, audit tools and instructions, preserve decisions across threads or develop project skills and repeatable end-to-end checks."
---

# Make a project usable without the original conversation

For an ongoing project, use the existing record or `JSTACK.md` if present.
When asked to build on a result, check the underlying evidence first.
Update the next decision and the reason for it within the authorized scope.
Keep hypotheses separate from observations. See
[outcomes](../jstack-discovery/references/outcomes.md).

## Make the work easier

Follow a real task from the first request to the owner's decision. Look
for unnecessary work even on a successful run.

**For the agent:** Can a newcomer find the right tool, run it without the
owner's help and check the result? Prefer a few capable tools with clear
purposes. Before adding one, try reusing an existing capability or removing
the step. Consolidate overlap only after checking which differences matter.

**For the owner:** Can they see the result, judge it and make the next
decision where they're already working? Bring the relevant evidence to
them instead of asking them to run commands, move files or compare logs.
Use a [visual](../jstack-visuals/SKILL.md) if it makes the choice clearer.

For example, a weekly export may work perfectly but still leave the owner
comparing two spreadsheets. If the existing report can show changes, use
that view and bring the exceptions into the conversation. Check that it
also catches removed rows before retiring the manual comparison.

Prefer a project-specific fix over a new general skill. Judge it by what
someone can now do and which steps they no longer have to perform.

## Choose the right fix

| Gap | Useful repair |
| --- | --- |
| Two guides disagree on how to start the app | Run both paths, correct the authoritative guide and link to it. |
| A report is only correct with a particular time zone | Encode the boundary in a test and explain the business rule beside it. |
| Reproducing a bug needs a long sequence of manual edits | Add a small resettable fixture or a local command. |
| A specialist task repeatedly needs the same judgment | Write a [project skill](../jstack-writing-for-agents/SKILL.md) with a clear trigger. Test it on the next case. |

Keep the entry point short: who uses the product, where important decisions
live, unusual constraints, and how to find real checks and release procedures.
Distinguish current behavior from proposed designs. Preserve existing provider
instructions. Personal preferences, account details and private chat history
do not belong in shared project knowledge.

## Check the result as a newcomer

For a local repair, rerun the affected task. For an audit or a new setup,
start in a clean checkout with a typical request. When available, give a
fresh agent the task, revision, safety limits and expected evidence without
the solution. Otherwise follow the documented route yourself and identify
that limitation. Fix verified gaps, not every possible question.

For repeated user journeys, use the [end-to-end guide](references/journeys.md).
Prioritize lost data, incorrect permissions and other failures that look
successful. Improve coverage as you work rather than delaying a small fix
until every feature has a test. Report what another contributor can now do,
where to start and what still depends on access or manual checks.
