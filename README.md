# <img src="assets/logo.svg" width="40" height="40" align="absmiddle" alt=""> JStack

**Tell your agent what you want to accomplish.** Starting from scratch? JStack helps you try the idea. Already have a project? See how it works today, what holds up and where it differs from what you meant to build. Then choose what to explore with your agent.

You don't have to start with software. A creator might need an original pilot script. A game designer might need a playable round and a test for whether friends choose a rematch. A dispatcher might need to spot a missed pickup before a customer calls. [See three worked examples](skills/jstack-discovery/references/pilots.md).

## Start in your project

### T3 Code

Use **T3 Code, Codex and Node.js 22.16+** on **Windows, macOS or Linux**. Start with one computer. Claude Code is optional. Open your project or an empty folder in T3 Code. Paste this into a Codex thread. Add a goal or a hunch if you have one:

> Install JStack from https://github.com/shootingallday/JStack for this T3 project. Read ONBOARDING.md first. Help me understand what I have and work out what to do next together. Show me the setup before applying it.

Already have a trusted copy? Give the agent its folder instead of the link. Only accept instructions and run code from a source you trust. No package install, GitHub account for local work or extra subscription is required.

**What happens next**

1. Your agent checks the workspace and tools. For an established project, you get a review in chat before choosing a direction. For a new idea, you work toward a first sample together. Say “just install the core” to skip both.
2. Review the proposed setup. You can keep it to the 20 core skills or add a project brief and a custom skill for work you'll repeat. Personal preferences stay outside the project.
3. Start a fresh T3 thread **in the same folder**. If you made a brief, try:

> Read our project brief. Show me the first pilot and how we'll decide whether to repeat it, change it or stop. What can we test now without publishing anything?

No goal yet? Try the [five-order example](DEMO.md) or [rethink a small video channel](DEMO.md#rethink-a-small-video-channel). You can use everyday language; there are no commands to memorize.

### Personal tasks from T3 Code

Stay in T3. JStack prefers [Aside and its CLI](ASIDE.md#use-aside-from-a-coding-agent) for personal tasks. Some hosts require you to name the browser, so the most reliable request is:

> Use Aside to order me a box of mac and cheese from Walmart. Show me the checkout before paying.

Your T3 agent checks browser and account access first. When available, it uses Aside directly to check the item, pack size, stock and delivery options, then prepares checkout. It asks before paying, shows changed terms again and verifies the order afterward. No skill import or separate Aside conversation is needed. [Try a no-purchase rehearsal](DEMO.md#practice-a-checkout).

### Working inside Aside Browser instead

No T3, coding agent, terminal or Node.js required.

**New workspace:** Download [JStack-Aside.zip](https://github.com/shootingallday/JStack/releases/latest/download/JStack-Aside.zip), extract it and create an [Aside Project](https://docs.aside.com/help/tasks#organize-work-with-projects). Choose the folder **directly containing `AGENTS.md` and `JStack/`**. If you see two nested folders called JStack-Aside, choose the inner one. Check [the Project instruction](ASIDE.md#start-with-the-project-zip), then start a Task and describe your goal.

**Existing workspace:** Start a Task in that Project and paste:

> Set up JStack from https://github.com/shootingallday/JStack in this Aside Project. Read ONBOARDING.md first. Help me try it on my work. Show me the setup before saving anything. Don't change account settings or schedule anything.

For an occasional task, [import one native `$jstack` skill](ASIDE.md#one-skill-for-any-task) instead. A Project can use all 20 workflows without importing them separately. [Try the browser demo](ASIDE.md#try-it-without-an-account-connection).

## Which tools will I need?

In Aside, start with a Task and the browser's own tabs. A [Routine](ASIDE.md#recurring-work) is optional.

In T3 Code, use Aside for personal browser tasks, Preview for app testing and the Device panel for mobile testing. Your agent checks what's available before relying on it. A fresh Codex session can review Codex work. A review checks the work, not whether people want it.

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

Ask your agent to “preview the latest JStack update” or “remove JStack from this project.” Use the same [onboarding guide](ONBOARDING.md) for either. Updates are manual. In T3, you can also ask to “show my JStack preferences” or “add Claude Code here.” [Check the installer preview](MANAGE.md#preserve-your-changes) for local edits. After updating, try “Rethink this project with me” in a fresh conversation.

- **Shared defaults:** [How the agent works](workflow.md) and the skills above. Project installs are visible to Git. Decide separately whether to share those files with collaborators.
- **Your preferences:** The T3 installer creates a [starter profile](preferences.md) in `~/.jstack/preferences.md` for this computer's user. Aside's native setup doesn't require that profile. Don't store credentials in instructions. Your agent may send instructions it reads to its model provider.
- **Your project:** The optional [project start](START.md) creates `JSTACK.md` and, where useful, a `project-*` skill. These are your files. They are visible to Git and survive JStack updates and removal. Keep private records out of them.

For updates and removal, see [Aside](ASIDE.md#update-or-remove) or [the T3 installer](MANAGE.md).

## Development

Run `node --test` with Node.js 22.16+, Git supporting `archive --add-virtual-file` and either Windows `tar.exe` or macOS/Linux `unzip`. For just the installer suite, run `node --test test/install.test.mjs`. To build the native download, run `node "/path/to/JStack/aside/pack.mjs"` from an empty output directory. It packages the current Git commit, not local edits. Build from the tagged public checkout for a release, verify the version in the extracted `JStack/RELEASE.md` and attach `JStack-Aside.zip` to that release. Untagged builds are previews.

## License

JStack is available under the [MIT License](LICENSE). See [source notices](NOTICES.md) for attribution.
