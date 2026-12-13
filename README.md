# <img src="assets/logo.svg" width="40" height="40" align="absmiddle" alt=""> JStack

**Tell T3 Code what you want to accomplish.** JStack helps your agent turn that goal into a first piece of work, check whether it helps and build skills specific to your project.

You don't have to start with software. A creator might need an original pilot script. A game designer might need a playable round and a test for whether friends choose a rematch. A dispatcher might need to spot a missed pickup before a customer calls. [See three worked examples](skills/jstack-discovery/references/pilots.md).

## Start in your project

Use **T3 Code, Codex and Node.js 22.16+** on **Windows, macOS or Linux**. Start with one computer. Claude Code is optional. Open your project or an empty folder in T3 Code. Paste this into a Codex thread and add your goal:

> Install JStack from https://github.com/shootingallday/JStack for this T3 project. Read ONBOARDING.md first. Help me turn my goal into a first experiment and show me the setup before applying it. My goal is …

Already have a trusted copy? Give the agent its folder instead of the link. Only accept instructions and run code from a source you trust. No package install, GitHub account for local work or extra subscription is required.

**What happens next**

1. Your agent checks the T3 environment, available tools and existing instructions. It asks what matters for your first result, researches the important unknowns and shows a sample.
2. Review the proposed setup. You can keep it to the 20 core skills or add a project brief and a custom skill for work you'll repeat. Personal preferences stay outside the project.
3. Start a fresh T3 thread **in the same folder**. If you made a brief, try:

> Read our project brief. Show me the first pilot and how we'll decide whether to repeat it, change it or stop. What can we test now without publishing anything?

No goal yet? Try the [five-order example](DEMO.md). You can use everyday language; there are no commands to memorize.

## Which tools will I need?

Start with T3's own tools: threads, inline visuals, Preview for browser tasks, the Device panel for mobile testing and shared MCP connections for services. Your agent checks what's available before relying on it. A fresh Codex session can review Codex work. A review checks the work, not whether people want it.

[Cua Driver](skills/jstack-computer-use/references/cua.md) is an optional way to operate a native desktop app when a file, API or command won't do. JStack checks whether the command is on PATH. It does not install or start Cua, grant permissions, change provider settings or control the screen during setup.

Using another computer? Project files can travel with Git. Check tools, access and private preferences in each T3 environment. [Set up a second machine](MANAGE.md#another-machine-or-checkout).

## The workflow

| When you need to… | Skills the agent can use |
| --- | --- |
| Decide what is worth making | [Discovery](skills/jstack-discovery/SKILL.md), [Rethink](skills/jstack-rethink/SKILL.md), [Questionnaire](skills/jstack-questionnaire/SKILL.md), [Visuals](skills/jstack-visuals/SKILL.md) |
| Make a change and prove it | [Setup](skills/jstack-setup/SKILL.md), [Build](skills/jstack-build/SKILL.md), [Diagnose](skills/jstack-diagnose/SKILL.md), [Performance](skills/jstack-perf/SKILL.md), [Independent review](skills/jstack-council/SKILL.md) |
| Work across tools | [Browser](skills/jstack-browser/SKILL.md), [Computer use](skills/jstack-computer-use/SKILL.md), [Parallel work](skills/jstack-orchestrate/SKILL.md), [Pause](skills/jstack-pause/SKILL.md) |
| Deliver safely | [Pull requests](skills/jstack-pr/SKILL.md), [Automated checks](skills/jstack-ci/SKILL.md), [Deployment](skills/jstack-deploy/SKILL.md), [Cleanup](skills/jstack-cleanup/SKILL.md) |
| Make next time easier | [Project knowledge](skills/jstack-project-context/SKILL.md), [Writing instructions](skills/jstack-writing-for-agents/SKILL.md), [Retrospective](skills/jstack-retro/SKILL.md) |

These are instructions, not permissions or a security boundary. Your agent should distinguish what it checked from what still needs a real viewer, player, customer or independent review.

## Make it yours

Ask your agent to “show my JStack preferences,” “add Claude Code here,” “preview the latest JStack update” or “remove JStack from this project.” Use the same [onboarding guide](ONBOARDING.md) for all four. Updates are manual.

- **Shared defaults:** [How the agent works](workflow.md) and the skills above. Project installs are visible to Git. Decide separately whether to share those files with collaborators.
- **Your preferences:** [Starter profile](preferences.md), generated in `~/.jstack/preferences.md` for this computer's user. Only JStack-enabled projects are told to read it. Don't store credentials there. Your agent may send instructions it reads to its model provider.
- **Your project:** The optional [project start](START.md) creates `JSTACK.md` and, where useful, a `project-*` skill. These are your files. They are visible to Git and survive JStack updates and removal. Keep private records out of them.

For exact paths, updates, backups and recovery, see [Managing an installation](MANAGE.md). For development, run `node --test test/install.test.mjs`.

## License

JStack is available under the [MIT License](LICENSE). See [source notices](NOTICES.md) for attribution.
