---
name: jstack-project-context
description: "Use when setting up, auditing or improving a project's agent knowledge, skills, tools or how we work in T3 Code, when work exposes recurring friction, or when creating or improving repeatable verification, including E2E tests."
---

# Project Context

Make the project understandable and operable without our conversation
history. An agent arriving with a realistic assignment should be able to
run the project, change it and prove the result.

## Knowledge

Understand who uses the product, how it works and which mistakes cost
the most. Identify domain rules, non-obvious constraints and operational
decisions an agent can't readily recover from the code or tools.

Keep the objective, latest evidence and next decision on the existing
issue or, if there isn't one, in the project's authoritative record.
Use `JSTACK.md` for the [goal, pilot and evidence](../jstack-discovery/references/outcomes.md)
when useful and there's no existing home for them.
Separate measurements from assumptions. Point a fresh agent there
rather than copying status into a second tracker or permanent instructions.

Keep essentials in the project's `AGENTS.md`. Point to authoritative
resources for detail. Explain unusual requirements, not the history of
every decision. Keep release settings where [Setup](../jstack-setup/SKILL.md)
puts them.

## Capabilities

During setup, everyday work and project reviews, look for ways to
improve how we work. Occasionally step back even when nothing is broken.
What could we do that neither of us has thought to ask for?

Give agents a small set of powerful tools they can find and use
independently. Consolidate overlapping tools. A fixture, diagnostic
command or resettable environment can save repeated investigation.

Design my experience as carefully as the product itself. Give me a
polished way to see results and make decisions inside T3 Code with
minimal effort.
Consider a custom tool, mod or integration when it makes a real
difference. Removing a step or a whole tool may work better.

Judge improvements by what they make possible and how much work
they take off my hands.

Propose project skills wherever specialized knowledge or workflows
justify them. Choose them for this project, not from a standard checklist.
Get my approval before creating a skill. Use
[Writing for Agents](../jstack-writing-for-agents/SKILL.md) for skills
and agent instructions.

## Verification

Work toward independent verification of the whole product. Start with
costly silent failures. Include authenticated workflows, integrations,
persistence and hard-to-reproduce failures. This is a long-term goal,
not a prerequisite for each change.

Exercise the real user path on the intended build. Use realistic,
resettable data and isolate real accounts, payments and messages.
Distinguish what a simulation proves from what still needs a live check.

Derive expected results independently. Read saved state back after a
reload. Show that meaningful failures are caught, using a known failure
or a controlled break in an isolated copy. Confirm the working version
passes. Keep evidence from the run and restore temporary state.

Choose tools that fit the product. See the
[worked example](references/journeys.md). For the e2e package, use the
[E2E reference](references/e2e.md). Use [Browser](../jstack-browser/SKILL.md)
or [Computer Use](../jstack-computer-use/SKILL.md) for hands-on checks.

## Maintenance

During ordinary work, fix relevant gaps as they surface. Keep the
investment proportionate to the benefit. For a project-wide audit,
check the existing instructions, skills and tools against real tasks.
Rebuild ineffective parts and remove obsolete ones.

For setup or a rebuild, try a representative task from a fresh checkout.
For a focused change, exercise the affected capability. Check that the
resources are discoverable and the task succeeds without undocumented
steps. Report what remains unverified and why.

## Fresh-agent checks

During onboarding, after substantial changes or when the project seems
harder to work in, the main agent can send a fresh T3 delegate to try
a realistic task when authorized. Use judgment, not a schedule.

Give it the intended revision, the assignment, safety boundaries and
the evidence to return. Leave out conversation history and coaching.
The main agent checks where it got stuck, fixes proven gaps in the
project and verifies the improvement.
