---
name: jstack-setup
description: "Set up a T3 Code project, check available tools and dependencies, onboard another machine or get an existing checkout running on Windows, macOS or Linux."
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

When adopting a substantial existing project, use [rethink](../jstack-rethink/SKILL.md)
to check which old constraints still apply before reorganizing its guidance.
Continue getting the current version running; a redesign is a separate choice.

For a new project, choose the smallest stack that can demonstrate the main
interaction. Start locally. Creating a hosted repository, adding a paid service,
enabling automation or publishing a preview needs its own authorization.
Prefer private visibility when a remote is wanted.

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

Follow the [first-run checklist](references/first-run.md) in a clean copy.
Fix missing steps at their source. If sign-in is unavailable, demonstrate
what works offline and name the exact interaction still untested.

Use [project context](../jstack-project-context/SKILL.md) for knowledge
future contributors will need. Check which branches or commands actually
trigger releases before suggesting a push. Record confirmed triggers and
recovery steps separately from permission to merge, deploy or roll back.
Label unknowns rather than guessing from a configuration file.

Give the user the shortest working start command, what they should see,
how to stop it, and the check you ran. Include any first-run step they
will encounter on a different machine.
