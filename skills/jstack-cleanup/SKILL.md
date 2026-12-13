---
name: jstack-cleanup
description: "Use after tests or implementation to release temporary resources, or when asked to clean up a development environment, disk space or old working copies. Not for refactoring code."
---

# Remove leftovers, keep the work

After an ordinary task, clean up what that task created and no longer needs.
For a broader cleanup request, establish the target and measure the starting
state. Separate reproducible outputs from work that exists only locally.
Don't turn a request for disk space into a reset of the development environment.

## Close the loop

- Account for test servers, watchers, browser tabs, temporary accounts, build
  folders and test databases. Check [process ownership](../jstack-pause/jobs.md)
  before stopping jobs. Confirm a database or account is disposable and belongs
  only to this run. A name containing “test” is not proof.
- Preserve requested exports, review evidence and the state needed for open
  work. Restore temporary settings only if they still have the value you set.
  Don't replace a newer user edit with an old backup.
- Resolve each target path and check its boundary before removal. Watch for
  links and Windows junctions pointing elsewhere. Avoid broad file patterns,
  whole-machine cache purges and forced deletion. If a removal could destroy
  the only copy, stop and get a decision with the exact impact.

## Git worktrees

A worktree is a separate working folder attached to the same repository.
Use `git worktree list --porcelain` to identify them. Protect the primary
checkout, current folder, locked trees and anything in use by another session.
Check each candidate's `git status --short --branch --untracked-files=all`,
ignored local files and commits not present on the intended target. A clean
status can still hide a local database or an unpushed commit.

Verify the actual changes landed or are safely recoverable. With a squash
merge, compare the merged change and check for later branch commits instead
of relying on branch ancestry alone. Check for active reviews and jobs. For a
confirmed disposable checkout use `git worktree remove` without force; treat a
refusal as evidence to investigate. Branch deletion is a separate decision.
Don't remove remote branches as a side effect of local cleanup.

Recheck resources and retained work. For a cleanup request, report what was
removed, measured space recovered when relevant, and what stayed and why.
