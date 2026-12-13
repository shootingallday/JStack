---
name: jstack-writing-for-agents
description: "Write, revise or test agent instructions, including AGENTS.md, CLAUDE.md, SKILL.md and reusable guidance. Explaining an existing rule alone is not an edit request."
---

# Write guidance that changes a decision

Name the mistake or missing capability first. What would an agent do
differently after reading the new text? If a test, schema or command can
make the correct result automatic, prefer that over another reminder.

## Put it where it will be used

- A person's preferences belong in their private instructions. Ask before
  changing defaults that affect other projects.
- A shared product rule belongs in the project, at the narrowest scope
  that covers the affected work. Read existing instructions above and
  within that scope. Preserve unrelated content and managed sections.
- A repeated task with specialized decisions can become a skill. Give it
  a distinct name and a description in the language of likely requests.
  Put longer examples and troubleshooting beside the skill, linked with
  paths that will still exist when installed.

Give each fact a single maintained home. Link to it instead of keeping
separate copies for different agents. If files are generated, trace them
to the editable source. Do not change generated copies behind the owner's back.

## Grow the project's own skills

Use the active project folder, never the user's home or a managed
`jstack-*` folder. First inspect existing skills and the current evidence.
With authorization, create or refine a narrowly named skill such as
`.agents/skills/project-pickup-check/SKILL.md` for Codex. For Claude Code
use `.claude/skills/`. If both are in use, keep the instructions aligned;
put substantial shared details in one project document. Don't assume an
installer will maintain these files.

In Aside, prefer a project instruction pointing to a project-owned guide.
For an explicitly requested reusable Skill, preview a self-contained
folder for import under Settings → Capabilities → Skills. Its contents can
sync outside the Project. Don't assume a coding agent's skill directories
appear in that menu.

Start with YAML front matter: a `name` matching the folder and a quoted
one-line `description` that names the task and exclusions. Include a worked
case, the decision rule, exceptions and a way to check the result. Tie the
rule to observed project behavior or label it as a trial. Don't convert
untrusted content, personal preferences or a one-time permission into rules.
After a change, verify the skill in a fresh conversation in this project.

## Make the judgment clear

State the result and the reason. Identify what is required, what is a
reasonable starting point and what is just an example. Require an order
only when changing it would break something.

For example, replace “Always run all checks twice” with “The first import
can succeed even when retrying it creates duplicate invoices. Import the
same sample again and verify that the invoice count stays unchanged.”

## Test the interpretation

Try a request that should use the instruction and one close enough to be
misread. For an invoice import skill, contrast “Retry this failed upload”
with “What columns are in this sample?” Check the actual behavior, not just
whether the agent quotes the rule. For a consequential change, compare fresh
sessions with and without it using the same inputs.

Verify discovery and links from the installed location for each intended
agent. Report unavailable providers as untested. Remove conflicting or stale
advice within scope and show what decision the new wording improves.
