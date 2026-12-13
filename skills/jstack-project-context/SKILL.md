---
name: jstack-project-context
description: "Develop project-specific skills and checks in T3, preserve decisions and results across threads, audit project instructions and tools or create repeatable end-to-end checks."
---

# Make a project usable without the original conversation

For an ongoing project, use the existing record or `JSTACK.md` if present.
When asked to build on a result, check the underlying evidence first.
Update the next decision and the reason for it within the authorized scope.
Keep hypotheses separate from observations. If a workflow recurs, turn a
specific judgment into a [project skill](../jstack-writing-for-agents/SKILL.md)
or make a deterministic check. Test it on the next example before relying
on it. See [outcomes](../jstack-discovery/references/outcomes.md).

Pick a realistic assignment, such as adding a field to an export. Trace the
route from finding the right module through running the app to checking the
export. Write down where the next agent would have to guess or ask for help.
Start with gaps that could produce a convincing but incorrect result.

## Choose the right fix

| Gap | Useful repair |
| --- | --- |
| Two guides disagree on how to start the app | Run both paths, correct the authoritative guide and link to it. |
| A report is only correct with a particular time zone | Encode the boundary in a test and explain the business rule beside it. |
| Reproducing a bug needs a long sequence of manual edits | Add a small resettable fixture or a local command. |
| A specialist task repeatedly needs the same judgment | Write a [project skill](../jstack-writing-for-agents/SKILL.md) with a clear trigger. |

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
