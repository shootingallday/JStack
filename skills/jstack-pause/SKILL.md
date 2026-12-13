---
name: jstack-pause
description: "Use when asked to pause, cancel or transfer work, stop a running job or give the user their computer back. Not for implementing a pause button."
---

# Stop work without losing progress

Stop starting new work immediately. If controlling the desktop, release it
first. Interpret scope from the request: “pause this” means the current task
and its workers. “I need this PC back” also covers other agent jobs on this
computer. Check the relevant threads, including child tasks. Don't stop
unrelated apps, shared services or the agent host.

1. Prevent new runs. Check queued work, automatic restarts, schedules and
   pull request watches tied to the task. Suspend only the matching triggers.
   In Aside, check linked Routines separately from the current run. Pause
   only those in scope and verify their status. Don't delete the Task.
   Record what will need restoring. Don't let a late result restart a pause.
2. Stop workers through their owner. In T3 Code, use `task_cancel` with the
   delegate's task ID when available. For a separate top-level thread in
   scope use its own stop control. Check for [remaining jobs](jobs.md),
   including servers started by tests. If a write is already in progress,
   prefer a safe cancellation point over leaving data half written.
3. Verify the final state. A cancellation request isn't proof of exit. Check
   for active workers, occupied ports and pending outside actions. Report
   what is still running or beyond your control, especially a submitted
   deployment that may continue without the local client.

Leave a short checkpoint in the thread: what changed, where the edits are,
what was verified, any uncertain operation and the next safe step. Preserve
uncommitted work and evidence. Stopping doesn't authorize discarding changes,
publishing a branch or rolling back a completed action.

## Resume or move

Resume a pause only on the user's signal or the condition they specified.
Cancellation ends the assignment. If asked to move, give the destination one
owner and confirm the source has stopped. In T3, use thread handoff if available,
including the checkpoint. Follow its instructions for ending the source turn.
A proposed transfer is not confirmation that work resumed.

On arrival, compare the revision and pending edits against the checkpoint
before running anything. Check that the needed tools and data are present;
don't transfer private credentials. Restart comparisons from a new baseline
if the machine changed. With no suitable destination, leave the work paused
and state what is needed. Never restart on a computer the user reclaimed.
