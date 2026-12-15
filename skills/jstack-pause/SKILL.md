---
name: jstack-pause
description: "Use when I want work paused, stopped, cancelled or moved, or need a machine back."
---

# Pause

Follow my intent. "Hold on" is often conversational. "Full stop" means
keep working to a ready, unmerged PR with auto-merge off.

## Pause work

Pause the requested work and its delegates wherever they run. A plain
pause covers this assignment. "Pause everything" covers all active agent
work across projects and machines. A narrower request affects only the
named work or machines.

Prevent queued work, watches, schedules and completion notifications
from restarting paused work. Resume only when I ask or at a time or
condition I specify. Cancellation doesn't mean deleting progress.

## Free a machine or move work

"I need my PC" or "move off the PC" means clear all agent work from
that machine across threads and projects. Keep it off until I give
the machine back. Continue the work elsewhere, not on the freed machine.

Move only the requested work when I narrow the scope. Use the destination
I name, otherwise choose a suitable machine by capability and load.
If all suitable machines are busy, queue the work elsewhere or schedule
a capacity check there with `schedule_task`. Resume when capacity allows.
Keep one owner for each restart so work runs once, without my involvement.

With no other machine available, keep the work pending and tell me.
Confirm paid use before moving work to paid capacity.

Stop the source jobs before restarting them. When a benchmark moves,
rerun the baseline and alternatives one at a time on the destination.
If the task requires the original hardware, keep that part pending
and continue what can move.

For "move this to the Mac", move the conversation too. Use T3's
`t3_thread_handoff` with the remaining work after stopping the source
processes. A proposed handoff isn't a completed move.

## Preserve and verify

Use T3's controls for threads and delegates. Identify [agent jobs](HEAVY-JOBS.md)
before stopping their owners and check for leftovers afterward. Protect
my apps, essential services and work outside the request.

Preserve edits and evidence. When a pause or transfer needs a checkpoint,
leave a concise comment on the existing GitHub issue: what's proven,
where the work is, what's blocked and what to do next. Keep private
details in the handoff. Commit or push when needed for a reliable handoff,
not for every interruption. If a push fails, keep the local work and say
where it is.

Verify what stopped and where each moved task is running or queued.
Report anything still running, unconfirmed or blocked in the main thread.
