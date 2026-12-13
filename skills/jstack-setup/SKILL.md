---
name: jstack-setup
description: "Set up or onboard a project, split onboarding across projects, check tools, add a machine or get an existing checkout running on Windows, macOS or Linux."
---

# Get to a working first result

Confirm the intended outcome before choosing dependencies. For a new
ambition, start with [discovery](../jstack-discovery/SKILL.md). In the
current T3 environment use [the capability check](references/tools.md).
Prove one real action. For a creative project that could be an original
shot list and a timing check, not a software repository. Use the development
steps below only when applicable.

## Start with what is there

Confirm the working folder, branch, pending edits and project instructions.
Compare the README with the actual launch scripts, runtime pins, dependency
lockfiles and test configuration. Notice separate apps in the same repository.
Use the project's tools rather than introducing a second package manager.
Inspect unfamiliar setup scripts before executing them.

When onboarding a project with real workflows, decisions or results, give
the owner the [Rethink review](../jstack-rethink/SKILL.md) in chat before
narrowing the goal or drafting guidance. Reuse prior research, not just
a link to it. Continue authorized setup in parallel. After the report, use
verified facts and agreed decisions for authorized documentation. Incorporate
later corrections. Silence doesn't settle open choices or approve edits.
Skip the review for a checkout launch, tool check, core-only install,
routine update or move to another machine.

For a new project, choose the smallest stack that can demonstrate the main
interaction. Start locally. Creating a hosted repository, adding a paid service,
enabling automation or publishing a preview needs its own authorization.
Prefer private visibility when a remote is wanted.

## One conversation per project

Only when asked to split onboarding, use a separate top-level conversation
in each intended project, not several workers in a single chat. Check the
destination and pass only that project's goal, scope and permissions.
For each install, include the trusted kit location or release accessible
there and direct the agent to read its `ONBOARDING.md` first. If no source
was specified, point to https://github.com/shootingallday/JStack for
inspection. Each project needs its own preview and approval.

Verify each conversation started in the right place and give the owner a
way back to each. If the host can't do this, provide the same handoffs as
separate starter messages with the intended folders. Say which are pending.

A routing-only conversation can finish after verified handoffs. Keep it
open if it still owes a comparison, a decision or follow-up work.

## Prepare the local environment

- Reuse the current T3 project if it points to the right checkout. Work on
  this computer unless another target matters to the request.
- Make the project easy to recognize. Reuse its own logo for a new T3
  project, or when asked to replace a placeholder. Check it at sidebar size
  and confirm the selected image will still exist after cleanup. Preserve
  an existing custom icon unless a change was requested.
- Prefer a project-local environment. Explain any missing system component,
  why it matters and a less invasive alternative before changing the machine.
- Use sample configuration with dummy values and a disposable data store.
  Verify that local credentials and captured output stay out of version
  control. Never replace a working configuration with the sample.
- If a tool connection (MCP) is needed, check T3's existing servers first.
  With approval, register the smallest useful scope through T3 and verify a
  harmless read from the intended agent. Leave provider settings alone.

## Prove and document the path

For environment setup, follow the [first-run checklist](references/first-run.md)
in a clean copy. Fix missing steps only within the authorized setup work.
A review alone doesn't authorize edits. If sign-in is unavailable, demonstrate
what works offline and name the exact interaction still untested.

Use [project context](../jstack-project-context/SKILL.md) for knowledge
future contributors will need. Check which branches or commands actually
trigger releases before suggesting a push. Record confirmed triggers and
recovery steps separately from permission to merge, deploy or roll back.
Label unknowns rather than guessing from a configuration file.

Give the user the shortest working start command, what they should see,
how to stop it, and the check you ran. Include any first-run step they
will encounter on a different machine.
