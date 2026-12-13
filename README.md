# <img src="assets/logo.svg" width="40" height="40" align="absmiddle" alt=""> JStack

Give your coding agent a way to work with you, from the first question to a change you can verify. Start with **T3 Code and Codex on one computer**. No extra model subscription, GitHub account for local work, or tool server required.

Instead of “the tests passed,” ask for “show me that a customer who refreshes the page still has the same cart.” JStack helps the agent find what matters, challenge a weak fix, try the real workflow and get another session to check its work.

## Start in your project

Open the project you want to work on in T3 Code. Paste this into a Codex chat:

> Install JStack from https://github.com/shootingallday/JStack and help me customize it. Read ONBOARDING.md first. Start with a preview for this project.

Already have a trusted copy? Give the agent its folder instead of the link. It uses **Node.js 22.16 or newer**, with no package install. If the project is new, an empty folder is enough. Only accept instructions and run code from a source you trust.

**What happens next**

1. Your agent checks available tools and existing instructions, then recommends a setup. You can accept the defaults or change how much explanation and control you want.
2. You see which files would change before anything is installed. Project scope adds shared instructions and skills to this folder. It creates a private profile outside it, not global agent instructions.
3. Start a fresh chat in the same folder. Try a useful, read-only task:

> Find the shortest way to check that this project works. Explain what the check would prove and one failure it would miss. Don't edit anything.

No project yet? Try the [five-order example](DEMO.md). You can use everyday language; there are no commands to memorize.

## The workflow

| When you need to… | Skills the agent can use |
| --- | --- |
| Decide what is worth making | [Discovery](skills/jstack-discovery/SKILL.md), [Rethink](skills/jstack-rethink/SKILL.md), [Questionnaire](skills/jstack-questionnaire/SKILL.md), [Visuals](skills/jstack-visuals/SKILL.md) |
| Make a change and prove it | [Setup](skills/jstack-setup/SKILL.md), [Build](skills/jstack-build/SKILL.md), [Diagnose](skills/jstack-diagnose/SKILL.md), [Performance](skills/jstack-perf/SKILL.md), [Independent review](skills/jstack-council/SKILL.md) |
| Work across tools | [Browser](skills/jstack-browser/SKILL.md), [Computer use](skills/jstack-computer-use/SKILL.md), [Parallel work](skills/jstack-orchestrate/SKILL.md), [Pause](skills/jstack-pause/SKILL.md) |
| Deliver safely | [Pull requests](skills/jstack-pr/SKILL.md), [Automated checks](skills/jstack-ci/SKILL.md), [Deployment](skills/jstack-deploy/SKILL.md), [Cleanup](skills/jstack-cleanup/SKILL.md) |
| Make next time easier | [Project knowledge](skills/jstack-project-context/SKILL.md), [Writing instructions](skills/jstack-writing-for-agents/SKILL.md), [Retrospective](skills/jstack-retro/SKILL.md) |

These are instructions, not permissions or a security boundary. An agent can only use tools its host provides. A fresh Codex session can review Codex work. If that isn't available, the agent should say so, rather than calling its own checks independent.

## Make it yours

Ask your agent to “show my JStack preferences,” “add Claude Code here,” “preview the latest JStack update” or “remove JStack from this project.” Use the same [onboarding guide](ONBOARDING.md) for all four. Updates are manual.

- **Shared defaults:** [How the agent works](workflow.md) and the skills above. Project installs are visible to Git. Decide separately whether to share those files with collaborators.
- **Your preferences:** [Starter profile](preferences.md), generated in `~/.jstack/preferences.md` for this computer's user. Only JStack-enabled projects are told to read it. Don't store credentials there. Your agent may send instructions it reads to its model provider.
- **Your project:** Keep build commands, business rules and other team knowledge in the project, outside JStack's marked section.

For exact paths, updates, backups and recovery, see [Managing an installation](MANAGE.md). For development, run `node --test test/install.test.mjs`.

## License

JStack is available under the [MIT License](LICENSE). See [source notices](NOTICES.md) for attribution.
