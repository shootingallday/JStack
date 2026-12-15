# Development loop

Measure the slow part of the actual workflow: installation, clean build,
one-line rebuild, type check, tests, startup or reload. Compare equivalent
runs and confirm the output still works. On Windows, polling a closed
port includes connection retries. For startup time, use the app's ready
signal and verify it belongs to this build.

## Storage and parallel worktrees

Check local paths for package stores, temporary files and compiler caches.
Keep package stores on the same filesystem as the projects they link to.
On filesystems that support them, test copy-on-write clones for large
inputs that must be isolated between worktrees.

Share immutable packages where the tool supports it. Isolate mutable
outputs, ports, locks and databases. Check for contention between builds
and account for disk use and cleanup if outputs live outside the worktree.

For recurring setup, consider a T3 worktree creation script
(`runOnWorktreeCreate: true`). Preserve other project scripts. Verify
a new worktree can run without undocumented steps. Keep project-specific
tuning with the project. Propose reusable improvements to JStack separately.
