---
name: jstack-computer-use
description: "Use for tasks in desktop apps, native dialogs, device controls and operating system settings, including requests to use the computer. For web pages use jstack-browser."
---

# Control a desktop without interrupting work

Identify the app, profile and setting that actually control the outcome.
For example, a new editor theme might apply to this workspace, one account
or every project. Read the current value and pick the narrowest matching scope.
Use an existing command or supported app interface if it can do the job quietly.
Don't assume a command shell has access to the interactive desktop.

## Before taking focus

A request to change a setting doesn't by itself allow taking over the screen.
Check the current permission and use background controls when possible. Opening
a helper, file picker or authentication window can still steal focus. If the
next step would interrupt the user, explain what needs control and for how long,
then wait for permission unless already granted. Release control promptly and
tell the user when they have it back. Stop input immediately if they take over.

If no suitable control exists, identify the exact blocked step and provide the
shortest manual route. Don't grant yourself accessibility rights, elevate a
process, install a driver or start a recording as a workaround. Microphone and
system audio capture require separate, explicit consent.

## Aim at the right control

1. Match the window to the app instance and document. Prefer an accessible
   control by role and label. If only pixels work, use a fresh capture of that
   window and its coordinate scale. Recheck after a dialog or layout change.
2. Inspect any existing value or selection. Some text actions replace the
   whole field; Enter may submit the form. Avoid global keystrokes. If using
   the clipboard, preserve it and restore it only if the user hasn't changed it.
3. Check what took effect before repeating input. A timeout after clicking
   Export might mean the file already exists. Verify output contents or
   reopen the settings view to confirm persistence, without restarting a
   busy app. Apply the [account and payment checks](../jstack-browser/SKILL.md)
   to actions in native apps too.

Undo temporary changes on every exit, watching for newer user edits. End your
control session, not the user's app. Report the outcome and any lasting changes
without sharing unrelated window contents or credentials.
