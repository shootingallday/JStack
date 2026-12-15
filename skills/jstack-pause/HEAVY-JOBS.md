# Identifying agent jobs

Use `t3_thread_list` across projects with subagents included and
`git worktree list --porcelain` to identify worktrees. Match them to
processes and ports. Check detached jobs, child processes and remote
workers too.

Match processes to the work by command, working directory and parent.
Check the PID and start time before stopping a process. A name or shared
folder alone doesn't establish ownership.

Cancel delegated work through its parent with `task_cancel`. Interrupt
top-level threads with `t3_thread_interrupt`. Coordinate with parents
on other machines so they don't send work back to a machine I've reclaimed.

Keep T3 itself and always-on services running. On Linux, check transient
user services. On Windows, a build's working folder may only be visible
on its compiler children.
