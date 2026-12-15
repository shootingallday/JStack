# Aside

## Direct control from T3 Code

Use `aside guide repl` on the machine running the CLI for its supported
operations. Versions differ. Avoid every route to Aside's agent, including
`aside exec`, a bare `aside "task"` and the MCP server's `exec` tool.

Use Aside directly by default. Keep the decision, work and proof in T3.
If the host requires an explicit browser choice, ask “Use Aside for this
task?” rather than treating these instructions as the user's choice.

1. Check the CLI, intended machine and running browser before connecting.
   On Windows the CLI can launch a visible browser. Ask before taking
   focus. Use the authorized browser profile on the device the user intended.
   Don't assume that a linked machine or the first profile is the right one.
2. Run `aside repl` with the intended host and profile.
   Use `--host local` when local is
   the intended browser. In a fresh session use `openTab` for a separate
   background tab. Use `snapshot` to check the site and account with a
   harmless read. Don't print a whole signed-in page or list unrelated tabs.
3. Use an existing sign-in only after verifying it. If needed, use Aside
   Vault autofill only for the intended site and account without reading
   credentials.
   Leave verification challenges to the user privately. Never request
   passwords or codes in the conversation. Respect site restrictions.
4. Prefer a continuing REPL across approval. A one-shot call can close
   its tab. If your own tab survives, use `attachBrowserTab` with its
   recorded target ID. Otherwise navigate back through the merchant's
   cart or order history with a read-only check. Recheck the site, account
   and live state. Don't replay a submission or add an item again to
   recover a checkout. If you can't recover it, say so. Use `closeTab`
   for your disposable tabs, not the user's windows.

If Aside is unavailable or not permitted, explain the specific gap.
Continue safe independent work, such as comparing public listings.
Don't substitute another session for account actions, switch profiles,
install software or change permissions without authorization. Don't
copy cookies or restart the browser to get access.

## Inside Aside

In **Aside**, use the current Task and native browser tools. Check the
site and intended account before acting. Work in a separate background
tab when possible. Don't call a second agent to control the same page.
Use the private handoff for sign-in or a verification challenge. Recommend
**Ask first** for live actions. Neither that setting nor a Skill enforces
permissions. Don't change the owner's settings.

## Aside Routines

For an ongoing check, prove a single run and agree on what counts as a
change. Don't schedule anything without explicit approval. Include the
scope, source, account, time zone, cadence, output destination and stop
conditions in the Routine itself. Don't depend on earlier chat or use
Memory as authorization. A missing source or sign-in request isn't an
empty result. Report it rather than expanding access.

Verify the saved schedule, assigned computer and next run. Confirm actual
results separately in Run history. The computer must be awake, online and
running Aside. Scheduled runs can't use desktop Computer Use. Manage pauses
and removal in Settings → Routines.
