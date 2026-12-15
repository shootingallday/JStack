# Cua Driver for desktop-only steps

Cua can read and operate native windows on the user's computer. It is not
a sandbox. Keep it out of a normal JStack install. Offer it when a specific
step needs the app, such as checking how a shipping program imports a file.
Explain which window you need, what you'll read or change and what can be
done without desktop access.

## Find an existing route

Check the tools available to this T3 project. Reuse an authorized Cua
connection. Otherwise, in Windows PowerShell, `Get-Command cua-driver`
locates a possible installation. Check its source before running it.
`cua-driver --version` identifies the binary, not a usable desktop.

With authorization to use the driver, choose one route:

- **Command line:** `cua-driver status` checks the background service.
  If it is running, inspect `cua-driver list-tools` and
  `cua-driver describe get_window_state` for this version. In PowerShell,
  pipe a JSON object to `cua-driver call <tool>` to avoid quoting errors.
  This route needs no MCP registration.
- **T3 tool server:** If a shared connection is needed, check
  `t3_mcp_servers_read` first. With approval, use `t3_mcp_server_update`
  for this project with the trusted executable and the argument `mcp`.
  Check the tools in a fresh T3 thread. Don't run `cua-driver connect` or
  edit individual model providers' settings.

On Windows, the driver must reach the signed-in desktop. A remote shell
alone doesn't establish that. In T3, use the intended Windows session.
`start_minimized` is best effort for packaged apps. A minimized window may
support controls but not screenshots. Don't relaunch an app to bypass
elevation. On macOS, check `cua-driver permissions status --json` for
Accessibility and Screen Recording. Leave privacy grants to the user.
Linux needs a compatible graphical session and accessibility services.
If the service isn't reachable, read the
warnings in `cua-driver doctor` privately. Don't restart shared services
or change permissions to make a check pass.

## If it's missing

Discuss installation separately from permission to control an app. Inspect
the current official installer and any downloaded helpers, including
`_install-common.psm1` on Windows. Don't pipe a remote script into a shell.

The Windows installer can change PATH, configure multiple providers,
exercise capture, pointer and keyboard input, and request elevation for a
highest-privilege sign-in task. Telemetry defaults to on for new installs
and the installer can send an installation event. Explain these effects
before asking for permission. Don't approve system prompts for the user.

For an approved, minimal new Windows installation, verify support for
`-NoPathUpdate -NoAutoStart -NoConnect -NoTest` in the downloaded version.
The last two also have process-level controls `CUA_DRIVER_NO_CONNECT=1` and
`CUA_DRIVER_NO_TEST=1`. An existing startup task may be re-registered even
with `-NoAutoStart`; inspect it first. If telemetry is unwanted, check the
installer's `CUA_DRIVER_RS_TELEMETRY_ENABLED=0` process override before
running it. With approval, `cua-driver telemetry disable` sets the persistent
preference. A later opt-out cannot retract an event already sent.

Use the full trusted path if the command isn't on PATH. An approved
temporary `cua-driver serve` in the intended desktop session can avoid
creating a permanent startup task.

Official guides: <https://cua.ai/docs/cua-driver/quickstart> and
<https://cua.ai/docs/cua-driver/reference/cli/serve-and-configure>.

## Stay in the background

Use one named `session` for the job. Hide its cursor overlay with
`set_agent_cursor_enabled` (`enabled: false`) before input. End your session
with `end_session` when finished. Don't change global cursor settings.

Find the intended window with `list_windows`. Pass its PID and window ID
to `get_window_state`. Prefer an `element_token` from the latest snapshot.
Use `include_screenshot: false` when the controls alone suffice. For pixels,
use window-local coordinates and the matching `capture_id` once, then read
again. A fresh snapshot can invalidate earlier targets.

Use background delivery. If the window is covered or the app refuses input,
try another non-disruptive route. Even a brief foreground retry needs
[screen permission](../SKILL.md). Keep input on the intended window, not
whichever app has focus.

Read back the effect before retrying. A reported success can miss the goal,
and an unconfirmed action may already have worked. Watch for text controls
that replace the entire value or submit on Return. If you used the clipboard,
restore it only if it still holds what you put there.

## Verify one real action

For an approved trial, use a disposable document in the target app.
For example, import a fictional shipment with a leading zero in its ID
into a test workspace, with notifications and dispatch disabled. If
there's no safe test workspace, stop at the import preview.

Did the ID retain its leading zero? A successful click doesn't establish
that. Distinguish a correct preview from a verified saved record.
