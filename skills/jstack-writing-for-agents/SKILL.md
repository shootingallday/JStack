---
name: jstack-writing-for-agents
description: "Use when creating or editing skills, AGENTS.md, CLAUDE.md, GEMINI.md or other instructions for agents."
---

# Writing for Agents

Write for capable agents. Explain the intended outcome, why it matters
and how to recognize success. Leave room for a better approach.

## What belongs

Keep my preferences, important constraints, knowledge that's hard to
discover and techniques that materially improve results. Prescribe steps
only when the method or order matters. Explain non-obvious requirements.

Distinguish requirements from preferences, recommendations and examples.
An example illustrates a choice. It doesn't set a limit or a default.

Use familiar language. Cut words that add no value, not expertise or
context an agent needs. Prefer a working tool or an automated check
over instructions when it can reliably enforce the requirement.

## Organization

Keep global instructions useful across projects. Keep project knowledge
in the project. Give each instruction one authoritative home. Link to it
where needed and put specialized detail behind a clear reference.

When you find a valuable, repeatable capability, consider a skill.
Propose the skill and get my approval before creating it, whether
project-specific or global. Keep approved project skills in the project
and ship them through its normal review process. Use the host's skill
directory, not a managed `jstack-*` folder. Start `SKILL.md` with YAML
front matter: a `name` matching the folder and a one-line `description`.
Use relative links to the skill's references.

Describe when the skill should fire in the words I'd use. Check nearby
requests where it shouldn't fire. Make sure the intended agents can
discover it and follow its references after installation.

## Validation

Reconsider existing instructions as models and tools improve. Look for
conflicts, duplication, outdated workarounds and rules that hold back
better solutions. Recommend unrelated global changes separately.

Use realistic requests to check how instructions are interpreted.
When the stakes or uncertainty warrant it, have independent agents try
ambiguous cases in isolation. Compare outcomes with and without the
instruction when its value is unclear. Routine wording edits don't need
a formal evaluation.

## Managed instructions

Edit the source, not generated or installed copies. Preserve unrelated
instructions. Show me global changes in chat and get my approval before
applying them, including changes from [Retro](../jstack-retro/SKILL.md).
Verify the installed result in each intended environment.

In Aside, prefer a project instruction pointing to a project-owned guide.
For an explicitly requested reusable Skill, preview a self-contained
folder for import under Settings → Capabilities → Skills. Its contents can
sync outside the Project. Don't assume a coding agent's skill directories
appear in that menu.
