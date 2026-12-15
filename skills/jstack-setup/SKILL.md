---
name: jstack-setup
description: "Use when starting or onboarding a project, setting up an existing repository, checking tools, adding a linked machine or preparing a development environment. For installing JStack itself use jstack-onboard."
---

# Setup

Make the project ready for development. On an existing project, fix
broken setup commands, stale instructions and missing capabilities
without disturbing working configuration or unfinished work.

For JStack installation itself, use [Onboard](../jstack-onboard/SKILL.md).
For a new ambition, start with [Discovery](../jstack-discovery/SKILL.md).
Use the [capability check](references/tools.md) for the active host.
A creative project may need a pilot and a timing check, not a repository.

## Onboarding an existing project

When onboarding a substantial project into T3 Code, bring me up to speed
as well as the agents. Give me the [Rethink](../jstack-rethink/SKILL.md) report
in chat before rebuilding agent guidance. Reuse earlier research, but
don't substitute a link, a setup summary or an offer to review it later.
Continue independent setup in parallel. After sharing the report,
update guidance from verified behavior and decisions we've made.
Don't wait for a reply to document facts or take silence as agreement.
As we discuss the findings, carry new decisions into the guidance.
A request just to get a checkout running doesn't need a project review.

## One conversation per project

When I ask to split onboarding across projects, give each its own
top-level T3 conversation in that project. Verify each handoff. A
coordinator that only routes work is done then; one responsible for
evaluating a trial or improving the workflow still has work to do.
Leave the conversations visible unless I ask you to settle them.

## Project

Use the name I give you or choose a short, descriptive one.
Create new GitHub repositories as private under my own GitHub identity
unless I specify otherwise. Check the signed-in account first. Use a
README on `main` and a lowercase, hyphenated name shared by the repository,
folder and T3 project. Don't create a new remote for an existing project
or publish local work just to get a checkout running.

Match the repository and workspace root before registering a project in
T3 Code. Reuse existing checkouts and registrations. For missing copies,
use `t3_project_clone` with the full `remoteUrl`. Register the folder
with `t3_project_create` on the same machine, using the checkout as
`workspaceRoot`.

Use the project's logo or create a distinctive custom SVG if it has
none. Check that it reads at sidebar size and set it as the T3 icon
with `t3_project_update`. Keep the image outside temporary worktrees.
Preserve an existing custom icon unless asked to replace it.

Keep the main checkout clean. Make changes in an isolated worktree.
Give each worktree its own port, database and build folder.
Use [Build](../jstack-build/SKILL.md) to track each implementation in
a GitHub issue, not everyday tasks.

## Machines

Start in the current T3 environment. Include other linked machines when
requested, checking each workspace, icon and tool connection separately.

Prefer existing tools. Install dependencies only where needed. First
check access, cost, permissions and side effects such as starting at
sign-in, telemetry, elevated tasks or changes to provider settings.
Use T3 for shared MCP servers. Test the capability on the machine and
in the session that will use it. An installed desktop tool may not
be able to reach the right window.

## Development environment

Use [Project Context](../jstack-project-context/SKILL.md) to establish the
knowledge and tools agents need to run and check this project.
Use [Writing for Agents](../jstack-writing-for-agents/SKILL.md) when
editing guidance. Keep shared instructions in `AGENTS.md`, with
`CLAUDE.md` and `GEMINI.md` pointing to it. Preserve provider-specific
instructions.

Explain what automated checks run when a change is proposed (CI).
Recommend inexpensive checks that catch real risks. Only set up
[CI](../jstack-ci/SKILL.md) when I ask.

For slow installs, builds, tests or reloads, use the
[development loop notes](references/dev-loop.md) and [Perf](../jstack-perf/SKILL.md).

## Releases

In the project's `AGENTS.md`, record where each service runs, what
triggers a release to each environment, and how to verify and recover it.
Link to existing operations docs for detail. Check the repo and the
provider's connected project, not just the presence of a config file.

Record my choices separately for merges, deployments, rollbacks and
shipping repairs. Ask about unresolved choices when they matter.
A deployment trigger describes what happens, not what I've authorized.

If recovery preferences are unset, recommend automatic repair and
deployment for personal projects, but approval before shipping repairs
for customer-facing or financially sensitive projects. Confirm my choice
and save it in the project's `AGENTS.md` so future releases don't need
the same conversation.

## Completion

Follow the [first-run checks](references/first-run.md).
Keep secrets, `.scratch/` and `.evidence/` out of Git. For projects
with code, prove a fresh checkout can run and pass its relevant checks,
including any required configuration, generated files and local data.

Confirm the project opens in T3 on each intended machine. Report any
offline machines without holding up the others, and explain how to start.
