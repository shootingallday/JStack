---
name: jstack-cleanup
description: "Use after a build or when asked to clean up a project, machine or development environment."
---

# Cleanup

When called by Build, clean up only this task's resources. Stop temporary
processes, release devices and remove throwaway files and environments.
Keep what an open PR needs to resume.

Use `git worktree list --porcelain` to inspect worktrees. Remove finished
worktrees and local branches once their latest changes are merged and
nobody is using them. Check untracked and ignored files before removal.
Protect local changes, credentials, settings, main checkouts and the
worktree you're running in. When ownership or safety is unclear, leave it.

When I explicitly ask for cleanup, abandoned local worktrees can go if
all their work is recoverable remotely. Keep their remote branches.
Age alone doesn't establish abandonment. Ask before irreversible removal.

For an explicit cleanup, cover the requested scope and summarize what
was removed, space recovered and anything worth bringing to my attention.
