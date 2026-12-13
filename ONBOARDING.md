# Onboard a project in T3 Code

Work in the T3 thread where the user asked. They supply the goal, not a configuration file. Do the setup for them. Don't turn an update, a question or an ordinary task into an onboarding interview. For existing installs use [Manage](MANAGE.md).

## 1. Confirm where the work belongs

Compare the T3 thread's working folder with the project's usual folder. A temporary worktree can disappear when a task ends. For a first project, recommend a local T3 thread in a lasting folder. If you're in a worktree, explain which folder would be affected. Respect the team's checkout rules: for a shared installation, use a worktree, review the project files through the normal Git process, then [adopt them](MANAGE.md#maintain-a-shared-installation) where needed. For a trial, explain that the install is local to this checkout. Don't silently switch folders, install into the kit itself or assume a linked machine is the destination. Ask if the intended scope is unclear.

Use a trusted copy of the requested JStack version outside the destination. Fetch a separate archive or checkout if needed; inspect the source and installer first. Never pipe downloaded code into a shell. If the source is inaccessible, request a trusted copy, not credentials in chat.

Check Windows, macOS or Linux on the **agent host** and Node.js 22.16+. Use a trusted existing runtime or explain what's missing before proposing a system change. Read the active project and user instructions privately, including overrides, generated files, skills and existing project notes. Check T3's available providers and tools, not just shell commands. Start with Codex; offer Claude Code only when connected or requested. See [T3 tools](skills/jstack-setup/references/tools.md).

If this is another checkout with shared JStack instructions and skills, verify them instead of reinstalling. For machine-local preferences alone, preview `node jstack.mjs profile`. A project upgrade belongs in its original installation or the team's normal change process.

## 2. Start with their ambition

If you don't know the goal, ask:

> What would you like to accomplish? You can describe the result or show me something you like. You don't need to know how to build it.

Use any answer already given. Ask the question that would most change the first piece of work, not a list about frameworks and tools. For example, “Would you sell a shipping service, or software dispatchers use themselves?” See [outcome discovery](skills/jstack-discovery/references/outcomes.md). Check relevant primary sources and the user's constraints. Don't collect private customer records to make a demo.

Show a small useful sample in the thread. Say what would prove it helps and what would make you change course. Offer one reusable project skill if the work has a real recurring decision. Name any missing capability and what can be done without it. Don't install Cua Driver or any other dependency as part of JStack.

If the user only wants setup or doesn't know yet, install the core without a draft. Offer the [read-only demo](DEMO.md) instead. Don't require an invented goal.

## 3. Recommend one setup

Recommend this project only, plain explanations and initiative on routine local steps. Honor “ask before edits” with `--pace confirm`, and “keep it short” with `--style brief`. Defaults are `--pace proceed --style explain`. Reuse existing preferences without flags. Preview any further edits to the private profile separately; it affects all enabled projects for this user on this machine.

For a specific goal, propose a shareable project brief and, when useful, the project skill. Show the actual text, including the trigger and actions. Explain that these files are visible to Git and remain after uninstall. Use only project-safe material. Keep personal context in conversation or the private profile, and secrets out of both. If sharing is inappropriate, skip the draft and continue in the thread.

## 4. Preview once, then apply

From the kit, run `node jstack.mjs install --project "PATH"` with the actual destination and selected flags. For an approved project direction, use [the draft format](START.md) and add `--start "DRAFT.json"`. Use `--claude` for both providers. Only an explicit account-wide request warrants `--global` instead of the project selector; never put project work there.

Show what will change: T3 environment, folder, providers, instructions, skills, profile, project-owned files and any conflicts. Distinguish a file preview from a verified tool connection. A request to install is not approval of an unseen plan. Wait for the user to accept the same file list and draft text shown in this thread. Repeat the same command with the printed `--apply` token. A changed plan needs a fresh preview. Never overwrite conflicts manually. Clean up your temporary draft and kit when no longer needed.

## 5. Make the first session count

Read back the active instructions, count the 20 core skills per selected provider and follow a link to a field guide. Check any custom skill and the brief against the agreed text. Confirm the profile is outside the project and not staged. Don't print it as proof or commit the installation.

Deliver the agreed pilot now if authorized. Otherwise show what the user can try. Give a concrete next prompt, such as “Using our project brief, test the pickup rule on a late scan and a cancellation. Don't send anything.” In a fresh T3 thread in the same folder, verify discovery, private preferences when accessible and the correct project-specific response. If that isn't possible, distinguish file checks from a live test. Check project trust, overrides, the folder and provider if discovery fails.

Explain that the user can ask to update, change preferences or remove JStack at any time. An installation doesn't authorize publishing, charges, desktop access, account changes or ongoing monitoring.
