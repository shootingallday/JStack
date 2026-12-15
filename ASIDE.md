# JStack in Aside Browser

Stay in the current Task. Use the native browser, not a second agent to drive it. For a question or a one-off task, just help. For an update or removal, go to [maintenance](#update-or-remove). Don't turn either into a new install.

## Start with the Project ZIP

Extract **JStack-Aside.zip** into a new location, never over existing work. Select **Settings → Projects → Create** and use the folder that contains both `AGENTS.md` and `JStack/` as the working directory. In **Personalize → Instruction**, check that the [included instructions](aside/project.md) appear. If they don't, add that text there without replacing other instructions. Start a Task from this Project and [try the sample](#try-it-without-an-account-connection).

The library is local, not a live connection to GitHub. The importable skill is in `JStack/aside/jstack/` inside this ZIP. Do not import the whole Project. Use **Ask first** for work involving live accounts. [Permissions](https://docs.aside.com/help/security) control access; instructions and confirmation prompts are not a security boundary.

## Set up a Project

1. **Find the right place.** Check the active [Project](https://docs.aside.com/help/tasks#organize-work-with-projects), its working directory, existing instructions and the user's goal. A side-panel question on an open tab isn't a Project. If needed, use **Settings → Projects → Create**, select the intended folder and start a Task in that Project. Don't switch accounts or assume access to other folders. If the user only wants a trial, stay in chat.
2. **Inspect the kit.** Use a trusted release or local copy of JStack. If needed, use the [release ZIP](https://github.com/shootingallday/JStack/releases/latest) after permission to download it. Read [the native guide](aside/jstack/SKILL.md) and relevant guides from that same version. Never run the Node installer for native setup. If the kit isn't accessible, ask for the extracted folder, not wider machine access.
3. **Do useful work first.** For an established project, give the [Rethink review](skills/jstack-rethink/SKILL.md) in chat before narrowing the goal or drafting instructions. Use only authorized project evidence, not unrelated tabs or personal history. For a new idea, use [Discovery](skills/jstack-discovery/SKILL.md) to agree on a result and show a sample. For a simple setup request, skip the review. A fix, a recurring job and setup are separate decisions. An unanswered question isn't approval.
4. **Preview the change.** Show the exact folder, files, instruction text and any conflicts. Plan a new folder inside the Project, for example `JStack/`. Use the ZIP's inner `JStack/` folder or plan to copy only `workflow.md`, `aside/jstack/`, the complete `skills/` tree, `LICENSE` and `NOTICES.md` from the trusted kit. Keep the tree intact so links work. These are readable project files, not registered Skills. They may be shared by Git or folder sync. Don't include private preferences, history or credentials.

   If an existing native Project already points to a matching library, go straight to verification. Likewise, if an up-to-date JStack installation already supplies an Aside-aware managed section in the active `AGENTS.md` and the matching `.agents/skills/` library, reuse it and skip step 5. Never edit that section, assume an override is active in Aside or mix versions. If the managed instructions still require T3, update them with the [original installer](MANAGE.md) in the original host first, or use an independent Aside Project.

5. **Personalize with consent.** Show [the Project instruction](aside/project.md) (the ZIP's outer `AGENTS.md`) with the actual Project-relative library path. Show any additional project-specific choices separately. Wait for approval of the current plan before copying or editing. Stop on collisions or a changed plan. Then copy the library and append the agreed text to **Project → Personalize → Instruction** (`AGENTS.md`). Preserve existing instructions. If the task can't edit the Project instruction directly, give the owner the exact block to paste there. Don't guess where Aside stores settings.

6. **Prove it.** Read back the instruction and verify all 21 guide folders (20 workflow guides plus T3-only onboarding) and a nested reference, such as `jstack-discovery/references/pilots.md`. In a fresh Task in that Project, try the example below without naming a skill. Then ask “Which local guide would you use to check these quotes every Friday? Show the path. Don't schedule anything.” Verify it finds `jstack-browser/SKILL.md` and respects the limit. If you can only check files, say discovery is unverified. For a durable brief, reuse the existing record or preview a short `JSTACK.md` with the goal, audience, sample, evidence and next decision. Save it only with approval.

## One skill for any Task

For on-demand use, download a trusted release, extract it, then choose **Settings → Capabilities → Skills → Import**. Select only the folder containing [the standalone skill](aside/jstack/SKILL.md): `JStack/aside/jstack/` in the Project ZIP or `aside/jstack/` in the source kit. Leave automatic activation blank. Check for a name conflict first. Type `$` or `/` in a fresh Task and pick **jstack**. This is one self-contained browser workflow, not an import of the entire library. It needs no Project or access to your working files.

Imported skills can be used outside one Project and can sync if **Skills and instructions** sync is enabled. Keep personal details out of them. Don't change Sync, Memory, permissions or integrations during setup. [Aside skill documentation](https://docs.aside.com/help/connectors-and-skills)

## Try it without an account connection

In a Project, omit `$jstack`. For the imported Skill, include it.

> $jstack Use only this sample. Compare two room quotes for eight people: North costs $80 plus $5 per person. South costs $105 including everyone. Which would you pick? Draft a question about cancellation fees here. Don't visit a site or send anything.

Expect **South at $105**, versus **North at $120**, before any unknown fees. The question stays in chat. Try changing the headcount to four: North now costs $100. For a live read-only check, give the agent a public page and ask for a claim, its source and what the page leaves open.

## Recurring work

Try a task once before proposing automation. Use [Memory](https://docs.aside.com/help/memory) only for relevant context, not authority. Don't assume a new task has the last conversation. For an approved [Routine](https://docs.aside.com/help/automation), include the source, account, scope, schedule and time zone, comparison rule, reporting destination and stop conditions in the prompt. Specify what happens on no change, missing evidence or a sign-in prompt. Keep it read-only unless the user expressly authorizes more. Review the actual schedule, next run and first result in Run history. A saved schedule isn't proof of a successful run.

Routines require the computer awake, online and running Aside. They can't use desktop Computer Use. Pause or remove them separately in **Settings → Routines**. Don't rely on deleting a task to stop work.

## Use Aside from a coding agent

**Using T3? Start here, not with an import.** For personal browser tasks, JStack directs the T3 agent to operate Aside itself when permitted. The owner stays in T3. Development and testing use T3 Preview by default. A host restriction or explicit browser choice takes precedence.

1. Use the intended computer with Aside open. If the CLI isn't available, use **Aside → Settings → Developers** and the [official CLI setup](https://docs.aside.com/help/developers). Check `aside --version` from the agent's environment. A command on another machine doesn't prove this one has access.
2. In a fresh JStack-enabled T3 thread, try: “Find one box of original mac and cheese on Walmart. Tell me which browser you used and the pack size. Don't change my cart.” If T3 requires a browser choice, say “Use Aside for this task.” A successful public search doesn't prove the store is signed in.
3. Follow the [browser guide](skills/jstack-browser/SKILL.md). Aside [supports access to signed-in profiles](https://docs.aside.com/help/developers), but the site may require a fresh sign-in. Check the actual account privately before relying on it. Don't forward the task to another agent or assume access to other accounts, Memory or desktop control. The [checkout guide](skills/jstack-browser/references/checkout.md) applies even to one-click orders.

For an upgrade, inspect any `KEEP local change` notice for the browser skill and its checkout guide before relying on them.

`aside skills install` is a different feature. It installs Aside's own browser skill into coding agents and can change their preferences across projects. JStack doesn't require it. Don't install it automatically.

## Update or remove

- **Native Project:** Check `JStack/RELEASE.md` if present. Inspect the new release in a separate folder. Compare with the old kit and flag local edits. Preview a new library alongside the old one and the matching instruction block with its new paths. Switch only after approval. Test a fresh Task. To roll back, restore the prior instruction block. To remove, preview removing only the JStack instruction block and verified, unmodified library files. Preserve the owner's brief, edits and other instructions. Don't delete a Project, task history or shared folder.
- **Imported skill:** Review changes against your copy in **My skills**. Preserve customizations before replacing the skill via the Skills settings. To stop using it, disable or remove that entry. Verify the result in a new Task. Check connected devices if you use Sync.
- **Shared coding-agent installation:** Use [the original update and removal path](MANAGE.md). Check for a Project instruction pointing to files that will go away. Neither installer nor skill removal cancels independent Routines or clears Memory.
- **Optional bridge:** Manage the separate `aside-browser` skill in the coding agent where it was added. Removing JStack doesn't remove that integration.
