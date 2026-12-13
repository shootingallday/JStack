---
name: jstack-computer-use
description: "Use for native desktop apps, system settings, file dialogs and requests to set up or use Cua Driver. Not for websites, mobile simulators or writing code for an app."
---

# Control a desktop without interrupting work

## Choose the right tool

- For a website, use the [browser](../jstack-browser/SKILL.md). A native
  file picker may need desktop access; the rest of the site does not.
- In T3, for an iOS Simulator or Android Emulator, use T3's Device panel and
  device tools. Don't drive the simulator window with a desktop tool.
- For a native app, prefer a supported command, export or API. Editing
  a script for a game doesn't require control of the game editor.
  If the task depends on the actual UI, in Aside use only enabled Computer
  Use with permission for the specific app, never a scheduled Routine.
  In T3, check for [Cua Driver](references/cua.md). It's optional.

Identify the app, profile and setting that actually control the outcome.
For example, a new editor theme might apply to this workspace, one account
or every project. Read the current value and pick the narrowest matching scope.
Confirm the task is running on the machine with the intended desktop.

## Before taking focus

A request to change a setting doesn't by itself allow taking over the screen.
Check the current permission and use background controls when possible. Opening
a helper, file picker or authentication window can still steal focus. If the
next step would interrupt the user, explain what needs control and for how long,
then wait for permission unless already granted. Release control promptly and
tell the user when they have it back. Stop input immediately if they take over.

If the app is out of reach, finish the independent work. For example, prepare
a sample import and give the user the exact check to make in the app.
Don't grant yourself accessibility rights, elevate a process, install a
driver or start a recording as a workaround. Microphone and system audio
capture require separate, explicit consent.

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
