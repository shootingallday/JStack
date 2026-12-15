# <img src="assets/logo.svg" width="40" height="40" align="absmiddle" alt=""> JStack

**My day-to-day workflow for [T3 Code](https://t3.codes).** Give your agent an outcome. It challenges the plan, does the work, gets a second opinion and shows what actually changed. It stays in the same conversation, even when several agents help.

## Install once

Start with T3 Code, a connected coding agent and Node.js 22.16+ on Windows, macOS or Linux. You can start in a thread without a project. Paste this:

> Install JStack from https://github.com/shootingallday/JStack. Read ONBOARDING.md first. Check my setup, recommend which models should build and review, and show me the plan before installing globally.

Use a source you trust. Your agent inspects existing instructions, skills, tools and connected providers first. Keep your own specialist skills. Review any conflicts, the backup plan and the model choices together. One model can build and review in separate sessions. You don't need a second subscription.

After approval, JStack installs for your user on this machine. It supplies **20 workflow skills and [one onboarding skill](skills/jstack-onboard/SKILL.md)**. Start a fresh T3 thread and try a [worked example](DEMO.md). GitHub is the project tracker, not a prerequisite for asking a question. Sign in when you need it.

## What to expect

| Say this | What happens |
| --- | --- |
| “Why did this break?” | Get the cause, evidence and a recommendation. No edits. |
| “Rethink this project.” | See how the pieces fit, what to question and what could disappear. |
| “Fix the export.” | Reproduce the problem. Find or create a GitHub issue. Work in isolation. Verify the export, get independent review and leave a merge-ready PR unless project policy says otherwise. |
| “Full stop.” | Make routine calls for me. Finish with the PR ready and auto-merge off. |
| “Full send.” | Make those calls and merge the reviewed revision when ready. Verify any authorized deployment. |
| “Council.” | Ask each configured reviewer for an independent judgment. Challenge findings with evidence. |
| “Check my JStack setup.” | Report what's usable, missing or in conflict. Don't search for updates or change anything. |

The [working rules](workflow.md) cover communication, quality, parallel work and proof. You settle threads yourself. JStack doesn't change T3's own settings. It asks before irreversible actions, extra charges and taking your screen. These are agent instructions, not a security boundary.

## Start with the work

**New or existing project:** Describe the idea or open the project in T3. [Setup](skills/jstack-setup/SKILL.md) handles the workspace. [Discovery](skills/jstack-discovery/SKILL.md) works for a game, a business or a creative project too. Test a [first sample](skills/jstack-discovery/references/pilots.md) before investing in infrastructure.

**Everyday task:** No project or GitHub issue needed. T3 can drive [Aside](ASIDE.md#use-aside-from-a-coding-agent) directly for signed-in tasks. For example, “Use Aside to find a box of mac and cheese at Walmart. Show me checkout before paying.” Only approve payment after reviewing the exact order. Use T3 Preview for app testing. [Ardia](https://ardia.dev/cli/) is another browser you can drive from a coding agent, not a maintained JStack integration.

**Just using Aside?** The lighter [Aside companion](ASIDE.md) works without T3 or Node. [Download the Project ZIP](https://github.com/shootingallday/JStack/releases/latest/download/JStack-Aside.zip) or import [one native skill](aside/jstack/SKILL.md).

## Optional tools

Global setup includes two local helpers. Neither runs during installation.

- [agent-take](tools/agent-take/README.md) records a browser flow or one window and creates a silent video and interactive review. Requires FFmpeg; browser capture also needs Chrome and playwright-core.
- [set-secret](tools/set-secret/README.md) writes a T3 file delivery to the project's ignored, untracked `.env`. The secret doesn't go into chat. The file is plain text, not a vault.

## Maintenance

Ask to change the model allocation, preview an update or uninstall. Updates are manual. Keep credentials out of instructions. See [installation details and migration](MANAGE.md), the [skill library](skills) and [source notices](NOTICES.md).

Run `node --test` with Git supporting `archive --add-virtual-file` and Windows tar or macOS/Linux unzip. [Media tests](tools/agent-take/README.md#test-locally) need the recording dependencies. To build the Aside download, run `node "/path/to/JStack/aside/pack.mjs"` in an empty directory. It packages the committed source. Verify the tagged version in the extracted `JStack/RELEASE.md`.

[MIT License](LICENSE)
