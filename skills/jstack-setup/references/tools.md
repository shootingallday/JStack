# Choose tools for this T3 project

Start with the next task, not a shopping list. Describe each relevant capability as **usable**, **present but unverified** or **missing**. Explain what that means for the pilot. Confirm access in the same T3 environment, project and agent that will do the work. A command name or a configured provider is not a successful test.

## Identify the machine doing the work

Use the current T3 environment and `t3_environment_read` when available. Check the runtime's platform and architecture rather than guessing from the device displaying the chat. Use `t3_environment_links` only when the task involves another machine. A linked environment isn't permission to move data or run jobs there.

- **Windows:** use PowerShell, quoted literal paths and `Get-Command`. Check that a native app and its driver are in the intended interactive session.
- **macOS:** check the active architecture and `command -v` in the agent's shell. App and terminal environments can differ. Leave system privacy grants to the user.
- **Linux:** check `command -v`, architecture and whether a graphical session actually exists. Keep headless work on file, CLI or service interfaces; don't install a desktop to run an import.

Shared project files can travel with version control. A fresh checkout does not inherit uncommitted changes, local preferences, installation records, sign-ins or running services. Verify the intended revision and project skill discovery at the destination. Avoid transferring credentials or duplicating integrations. Keep separate test data and make one thread responsible for each action.

## Match capability to task

| Need | First choice in T3 Code | What to verify |
| --- | --- | --- |
| Understand the workspace | Current thread and project details; `t3_project_read` when available | Match the intended folder and active checkout. A temporary worktree is not the default checkout. |
| Ask for another judgment | `orchestrator_capabilities` and a fresh, authorized review task | Check that the requested provider can start a separate session with the right inputs. The same model is fine. |
| Compare designs or explain a result | Inline `html_preview` then `html_render` | Check the rendered result at the intended size. Don't host it publicly. |
| Work in a browser on request | [T3 Preview](../../jstack-browser/SKILL.md) | Check session, account and target. A page loading is not proof of a saved change. |
| Work in a native desktop app | Supported export, API or CLI first; [Cua Driver](../../jstack-computer-use/references/cua.md) for a genuine UI gap | Confirm platform, desktop session, permission and a harmless read. Seeing the executable on PATH does not establish control. |
| Exercise a mobile build | T3 device tools | Check device availability and the bound session before actions. |
| Connect another service | T3's MCP server controls | Check environment and project registrations with `t3_mcp_servers_read` first. Use a narrow, read-only sample to verify the intended access. |

Use only the tools actually exposed in this thread. Follow the host's rules for delegation and device sessions. For a missing capability, keep useful work moving: a redacted CSV can test a dispatch rule without a carrier integration, and a storyboard needs no video editor. State which real-world check is still outstanding.

Before adding a dependency, explain what it unlocks, what it can read or change, cost, startup behavior and how to remove it. Get approval for the specific change. For an MCP connection use `t3_mcp_server_update` in T3, project scope when possible. Do not edit individual provider configurations or duplicate an existing server. Use private sign-in, not a token in a chat or project file. Verify with the chosen provider; record only the non-sensitive setup facts the project needs.

No additional driver, subscription, repository host, analytics service or MCP server is part of the base installation.
