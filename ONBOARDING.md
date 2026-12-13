# Help someone install JStack

Use this guide in the conversation where the user asked for setup. A link to this guide is not permission to change a computer. For changes to an existing installation, use [Manage](MANAGE.md).

## Look first

Identify the intended project, not the kit's own checkout. If uncertain, ask which folder to use. Work from a trusted copy of JStack outside that folder. If needed, fetch the requested revision into a separate temporary folder with Git or a source archive. Check the source and installer before executing it. Don't run code piped from a URL. If the source is inaccessible, request a trusted copy, not credentials in chat.

Check Node (22.16+), available T3 providers and tools, existing skills, and the instructions the agent actually loads. Include user and project rules, overrides and nested instructions where relevant. Don't print their contents or inspect credentials. Look for generated files, duplicate skills, size limits and conflicts. A command on PATH does not prove a provider is connected. If Node is missing, explain the need and offer the official Node.js LTS download or an approved existing runtime; don't install system software silently.

Start with Codex. Offer Claude Code only when available or requested; never make signing up a setup step. A Git host, browser access and parallel agents are independent capabilities. Check what's present, not what a different session could do. No MCP server is required. If the user later asks to add one, check existing registrations in T3, use T3's shared server controls at the narrowest scope and verify with the intended providers. Don't edit provider settings.

## Have a short conversation

Summarize what you found. If the user already specified their choices, skip the questions that are settled. Otherwise make one concrete recommendation, for example:

> I found Codex and existing project instructions. I recommend keeping those, adding JStack just here, and explaining new terms as we go. I'll make routine local changes when you ask for a result, then show how I checked them. Would you prefer shorter replies or a plan before edits?

Accept everyday answers. “I'm learning, show me a plan first” maps to `--pace confirm`. “Just the result” maps to `--style brief`. Defaults are `--style explain --pace proceed`. Ask about priorities beyond these only when they matter. A preference for initiative is not permission to publish, spend money or control the screen.

For an existing profile, reuse it. Offer the user a short proposed edit for anything more personal: language, examples, review style or where to stop. Explain it applies across their JStack installations on this account. With approval, edit only the relevant lines in the private file after setup. Never put their answers into a repository, command line, public issue or shared template.

## Preview, then install

From the kit folder run `node jstack.mjs install --project "PATH"` with the real destination and chosen flags. The first run only previews. The [management guide](MANAGE.md) covers scope, configuration and conflicts. Use `--global` **instead of** `--project "PATH"` only for an explicit request to affect all projects on this account. Don't use both scopes for the same project by default.

Show the destination, providers, existing instruction sections affected, skill count, private profile and any conflicts. Explain which changes Git can see. Summarize the [defaults](workflow.md) and new preferences, not just a file count. Ask whether to apply this preview. Wait for assent; a request to install is not approval of an unseen plan. Repeat the exact command with the returned `--apply` token. If anything changed, show a new preview. Never work around a refusal by overwriting files.

## Leave a working first session

Read back the selected instruction files and count the installed skills for each chosen provider. Check a link from Build to a field guide. Verify the profile is outside the project, not staged, and never print it as proof. Inspect the project diff, leaving commits to a separate decision. Clean up any temporary source copy you made when it is no longer needed.

Explain how to open a fresh chat in the installed project. In that chat check that the instructions, chosen preference and `jstack-build` are available. If discovery fails, check the selected folder, provider, project trust, overrides and context limits. Respect access boundaries; if the profile cannot be read, explain that defaults apply. Don't claim a fresh-session check from the installer output.

Offer the first task in the [README](README.md) or the [sample investigation](DEMO.md). Include the prompt directly in chat. Finish with how to ask for a change or uninstall, including the source to use if the temporary copy is gone.
