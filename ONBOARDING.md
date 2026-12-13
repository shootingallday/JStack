# Choose the right setup

Identify the active host from the task and available tools, not the model name, an installed browser or a file in the project. In an Aside Task, follow [Aside setup](ASIDE.md) **instead of** the installer below. In T3 Code, keep the T3 setup. Using Aside for personal tasks doesn't require importing a skill into Aside. If the target is unclear, ask which workspace should get JStack before changing anything.

## T3 Code

Work in the T3 thread where the user asked. For a requested split, follow [one conversation per project](skills/jstack-setup/SKILL.md#one-conversation-per-project). Don't turn a question, ordinary task or [maintenance request](MANAGE.md) into onboarding. For just getting a checkout running, use [Setup](skills/jstack-setup/SKILL.md) without an install or review. If JStack is already installed and the user wants to understand the project, give the review in step 2 without repeating installation.

## 1. Confirm where the work belongs

Compare the T3 thread's working folder with the project's usual folder. A temporary worktree can disappear when a task ends. For a first project, recommend a local T3 thread in a lasting folder. If you're in a worktree, explain which folder would be affected. Respect the team's checkout rules: for a shared installation, use a worktree, review the project files through the normal Git process, then [adopt them](MANAGE.md#maintain-a-shared-installation) where needed. For a trial, explain that the install is local to this checkout. Don't silently switch folders, install into the kit itself or assume a linked machine is the destination. Ask if the intended scope is unclear.

Use a trusted copy of the requested JStack version outside the destination. Fetch a separate archive or checkout if needed; inspect the source and installer first. Never pipe downloaded code into a shell. If the source is inaccessible, request a trusted copy, not credentials in chat.

Check Windows, macOS or Linux on the **agent host** and Node.js 22.16+. Use a trusted existing runtime or explain what's missing before proposing a system change. Read the active project and user instructions privately, including overrides, generated files, skills and existing project notes. Check T3's available providers and tools, not just shell commands. Start with Codex; offer Claude Code only when connected or requested. See [T3 tools](skills/jstack-setup/references/tools.md).

If this is another checkout with shared JStack instructions and skills, verify them instead of reinstalling. For machine-local preferences alone, preview `node jstack.mjs profile`. A project upgrade belongs in its original installation or the team's normal change process.

For shopping, bookings or signed-in tasks from T3, check [Aside readiness](ASIDE.md#use-aside-from-a-coding-agent). The installer only reports whether the CLI is on PATH. If it's missing, explain how to enable it when needed. Don't start a browser, inspect accounts or install another skill during setup. Keep other work moving. A customized `jstack-browser` may retain older routing; compare any skipped files before claiming the new behavior is active.

## 2. Meet the project where it is

**Core only.** If that's all the user wants, skip to step 3 without a draft or review.

**Established project.** If there are real workflows, decisions or results to learn from, give the owner the [Rethink review](skills/jstack-rethink/SKILL.md) in this thread first. Use the kit's guide even before installation. Do this even without a stated goal. A hunch about a fix isn't a request to limit the review. Respect an explicit narrower scope.

Keep independent setup checks moving. Before asking the owner to pick a first experiment or drafting project guidance, show what you found, not a link or an offer to look later. Invite corrections and let them pick any part to explore. Follow up until you agree on the outcome and what would demonstrate it. Use the sample guidance below when a pilot makes sense. If the direction stays open, you can still preview the core.

Keep the review's invitation to implement separate from the installation preview. Never use a single yes for both. An install approval covers only the plan shown in step 4. If the owner accepts the project recommendation instead, that doesn't approve setup.

**New idea.** Use any goal already given. If you don't know the goal, ask:

> What would you like to accomplish? You can describe the result or show me something you like. You don't need to know how to build it.

Ask the question that would most change the first piece of work, not a list about frameworks and tools. For example, “Would you sell a shipping service, or software dispatchers use themselves?” See [outcome discovery](skills/jstack-discovery/references/outcomes.md). Check relevant primary sources and the user's constraints. Don't collect private customer records to make a demo.

Show a small useful sample in the thread. Say what would prove it helps and what would make you change course. Offer one reusable project skill if the work has a real recurring decision. Name any missing capability and what can be done without it. Don't install Cua Driver or any other dependency as part of JStack.

If the user doesn't know yet, preview the core without a draft. Offer the [read-only demo](DEMO.md) instead. Don't require an invented goal.

## 3. Recommend one setup

Preview what you can without settling open choices. A reply covers only the options it addresses. A skipped option is never approval. Ask again only if the answer still affects the result or permission to proceed.

When recommending tools, look for [steps the project could do without](skills/jstack-project-context/SKILL.md#make-the-work-easier), not just missing capabilities.

Recommend this project only, plain explanations and initiative on routine local steps. Honor “ask before edits” with `--pace confirm`, and “keep it short” with `--style brief`. Defaults are `--pace proceed --style explain`. Reuse existing preferences without flags. Preview any further edits to the private profile separately; it affects all enabled projects for this user on this machine.

Only propose project files for an agreed direction. Reuse any existing brief. For a new brief or project skill, show the actual text, including the skill's trigger and actions. Explain that these files are visible to Git and remain after uninstall. Use only project-safe material. Keep personal context in conversation or the private profile, and secrets out of both. If sharing is inappropriate, skip the draft and continue in the thread.

## 4. Preview once, then apply

From the kit, run `node jstack.mjs install --project "PATH"` with the actual destination and selected flags. Only for a new brief, use [the draft format](START.md) and add `--start "DRAFT.json"`. Use `--claude` for both providers. Only an explicit account-wide request warrants `--global` instead of the project selector; never put project work there.

Show what will change: T3 environment, folder, providers, instructions, skills, profile, project-owned files and any conflicts. Distinguish a file preview from a verified tool connection. A request to install is not approval of an unseen plan. Wait for the user to accept the same file list and draft text shown in this thread. Repeat the same command with the printed `--apply` token. A changed plan needs a fresh preview. Never overwrite conflicts manually. Clean up your temporary draft and kit when no longer needed.

## 5. Make the first session count

Read back the active instructions, count the 20 core skills per selected provider and follow a link to a field guide. Check any custom skill and the brief against the agreed text. Confirm the profile is outside the project and not staged. Don't print it as proof or commit the installation.

Deliver the agreed pilot now if authorized. Otherwise show what the user can try. Give a concrete next prompt, such as “Using our project brief, test the pickup rule on a late scan and a cancellation. Don't send anything.” In a fresh T3 thread in the same folder, verify discovery, private preferences when accessible and the correct project-specific response. If that isn't possible, distinguish file checks from a live test. Check project trust, overrides, the folder and provider if discovery fails.

Explain that the user can ask to update, change preferences or remove JStack at any time. An installation doesn't authorize publishing, charges, desktop access, account changes or ongoing monitoring.
