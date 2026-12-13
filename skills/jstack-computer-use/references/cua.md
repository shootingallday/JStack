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
alone doesn't establish that. On macOS, leave Accessibility and Screen
Recording grants to the user. Linux needs a compatible graphical session
and accessibility services. If the service isn't reachable, read the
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

## Verify one real action

For an approved trial, use a disposable document in the target app.
For example, import a fictional shipment with a leading zero in its ID
into a test workspace, with notifications and dispatch disabled. If
there's no safe test workspace, stop at the import preview.

1. Choose a unique non-sensitive `session` label. Reuse it on every tool
   that accepts it. Hide only that session's overlay with
   `set_agent_cursor_enabled` set to `enabled: false` before input.
2. Filter `list_windows` by app or process. Match the document, process
   ID and window ID. Read `get_window_state` with `include_screenshot: false`
   when the controls suffice. Avoid collecting unrelated windows.
3. Target an `element_token` from the latest read. Use background delivery.
   If the app refuses or a window would come forward, pause that action
   and follow the [screen permission rules](../SKILL.md). An error hint
   suggesting foreground mode is not consent.
4. Read the result again. Did the ID retain its leading zero? A successful
   click doesn't establish that. Distinguish a correct preview from a
   verified saved record. End your session with `end_session` even on failure.
