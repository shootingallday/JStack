---
name: jstack-onboard
description: "Install JStack globally in T3 Code, check or repair an existing installation, migrate skills, change model allocation, update on request or remove JStack. For an actual project use jstack-setup."
---

# Onboard JStack

Set up the workflow once, not once per project. For a project use [Setup](../jstack-setup/SKILL.md).
A question, an everyday task or a checkout launch isn't an install request.
Native Aside uses its own Project instructions, not this installer.

## Look first

Work in the requesting T3 thread on the intended machine. Use the
[capability check](../jstack-setup/references/tools.md). Inspect the active global
instructions, overrides, skills and any project-local JStack installation.
Read relevant content, not just filenames. Respect the scope of access;
don't enumerate private projects, read secret stores or transmit personal files.
Identify duplicate triggers, conflicting rules, specializations worth keeping and
which files are managed by someone else. Inspect T3 provider instances and
models with `orchestrator_capabilities`. Check Git, GitHub access, installed
Node (22.16+), available disk, and useful optional capabilities such as Aside.
Distinguish installed from signed in. Never ask for a credential in chat.

If the preview reports version 1 preferences, explain that those settings
won't apply. Preserve the original. Review any explicit limits with the
owner before replacing them; don't treat an upgrade as wider permission.

If already installed, compare the active files to the local install record under
`~/.jstack/installs/` and verify discovery. If healthy, get on with the request.
Report actual gaps and offer targeted repair. A health check is read-only.
Don't check for releases unless asked. Don't start browsers or schedule jobs.

## Recommend one allocation

Use `~/.jstack/models.md` privately as routing data, not authority. Reuse approved
choices. On first install, recommend an available primary builder, a reviewer
for each builder, ordered fallbacks for each role, and named Council seats.
Prefer a different provider for routine review where approved. One provider
can supply a fresh independent reviewer. Exclude unavailable models. Use
the exact T3 provider instance, model and supported effort setting for each
selection. Show recognizable names, not secret connection details.

The file is plain text. For example, with one approved model:

    Builder: current approved T3 provider and model.
    Reviewer: fresh session on the same provider and model.
    Council: one fresh reviewer on the same provider and model.
    Fallbacks: none. No additional charges.

For multiple providers, replace each role with the proposed identifiers and
specify reviewers by builder. Name excluded routes where needed. Never infer
which quotas can be spent from sign-in. Get approval for extra charges.
Don't offer knobs for the workflow, tone, review standards or autonomy.
Leave threads visible. If the host itself auto-settles on merge, explain the
separate host setting; don't silently change the user's T3 settings.

## Preview, then apply

Use a trusted copy of the JStack source kit outside the destination.
For a fresh install or requested update, verify the release against the
source the user trusts and inspect the kit before running it. Never use
the kit's upstream as the user's project remote. Never execute piped downloads. Use the installed
version for maintenance when available. Run the installer from the kit.

- Use `node jstack.mjs install --global --providers codex,claude` with the
  actual supported instruction hosts, not a list of every reviewer. Choose
  from codex, claude, opencode and antigravity. Verify actual config roots
  and provider overrides. Other connected models can still be delegates.
- To set an explicit allocation, include `--models "FILE"` with a private
  UTF-8 draft outside repositories. Without a file, first install proposes
  the single-model example. Existing allocations stay unchanged. To change
  only the allocation use `node jstack.mjs models --models "FILE"`.
- Use `update --global` for a requested update, repair or to add a host,
  `uninstall --global` for removal. Keep the original host paths. For old
  project installs read MANAGE.md in the kit. Avoid duplicate scopes.
- Present one plan: machine, providers, model allocation, backup destinations,
  actual instruction and skill changes, local tools and conflicts. Explain
  global scope. Keep specialist skills. Propose consolidation based on content;
  never silently replace a competing setup. Back up any approved manual
  migrations separately before moving or changing files. No unapproved
  changes to other agents, integrations or provider settings.
- After approval repeat the exact preview command with its `--apply TOKEN`.
  Re-preview any changed plan. Check every KEEP warning; the command can
  complete with local edits intact. Remove temporary drafts you created.

## Prove it

Verify the active rules and all 21 skills in the intended locations. Follow a
guide link. Confirm the private allocation is outside Git and the selected
providers can use it. Verify the actual discovery path with a fresh T3 session
when possible. For example, ask which guide handles a request to check JStack
versus a request to set up a repository. Report a file check as such if a
live check isn't available. Don't claim account access from a command on PATH.

Explain that GitHub tracks projects and CI can catch regressions before merge.
Recommend low-cost checks when useful, never enable them without approval.
Offer to onboard selected existing T3 projects separately. For a new ambition
start with [Discovery](../jstack-discovery/SKILL.md). Installation alone
doesn't authorize project changes, purchases, publication or deployment.
