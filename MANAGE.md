# Managing an installation

For a native Aside Project or imported skill, use [Aside maintenance](ASIDE.md#update-or-remove). The commands below manage coding-agent files, not Aside's settings.

In T3 Code on Windows, macOS or Linux, use a trusted JStack copy and Node.js 22.16 or newer. Run these commands from the kit on the machine hosting the agent, not the destination folder. Replace `PATH` with the actual project folder. The installer uses only Node's built-in modules. It doesn't fetch code, run hooks, change provider settings, stage files or sign you in.

| Goal | Preview |
| --- | --- |
| Start in one project | `node jstack.mjs install --project "PATH"` |
| Include a [custom project start](START.md) from your T3 conversation | `node jstack.mjs install --project "PATH" --start "DRAFT.json"` |
| Create just the private profile on a new computer | `node jstack.mjs profile` |
| Maintain a shared install in a new checkout | `node jstack.mjs adopt --project "PATH"` |
| Start with short answers and a plan before edits | `node jstack.mjs install --project "PATH" --style brief --pace confirm` |
| Use both providers from the start | `node jstack.mjs install --project "PATH" --claude` |
| Add Claude Code later | `node jstack.mjs update --project "PATH" --claude` |
| Update all installed providers from this kit | `node jstack.mjs update --project "PATH"` |
| Remove all installed providers in this scope | `node jstack.mjs uninstall --project "PATH"` |
| Install for this computer's user | `node jstack.mjs install --global` |

For account-wide updates or removal, also replace `--project "PATH"` with `--global`. This affects other projects, not other operating system users. Avoid overlapping scopes unless you want both sets of instructions. Switching scope? Remove the old installation first, then preview the new one.

Review the file list and [workflow](workflow.md). To apply, repeat the preview command with `--apply` and the value it printed. The value identifies a plan, not a credential. If inputs changed, preview again. A preview that says “No changes” needs no second step. Close other editors or agents modifying these same files before applying.

## Another machine or checkout

The same commands work in PowerShell on Windows and a terminal on macOS or Linux. Check the platform and folder printed in the preview. `--global` affects the current user on that machine only. For a linked T3 environment, check which host runs the agent before installing. JStack doesn't copy work or credentials between machines.

If shared instructions and skills already arrived with the project, verify them in a fresh T3 thread. Do not claim ownership by reinstalling over them. Use `node jstack.mjs profile` to preview just the private starter preferences on the new host. It supports the style and pace flags and never writes project or provider files. If the profile exists, keep it or review edits separately.

If the project files did not travel with the checkout, preview a normal project install there. Recheck actual provider, desktop and [tool access](skills/jstack-setup/references/tools.md) for that environment. A headless Linux machine can run the workflow without desktop control. Use version control for authorized sharing of project changes, not for preferences, installation records or authentication.

## Maintain a shared installation

An installation record belongs to one checkout on one machine. If a T3 worktree was removed after its changes landed, the shared files still work. You don't need to reinstall, copy the previous record or edit the default checkout. To maintain those files in a fresh working copy:

1. Confirm which version supplied the committed JStack files. Get a trusted copy of that release outside the project. Never use a reference supplied by an untrusted checkout.
2. From the current kit, preview `node jstack.mjs adopt --project "PATH" --from "ORIGINAL_KIT"`. Omit `--from` if the installed version matches the current kit. Include `--claude` if both providers are installed.
3. Check the source, destination and providers. Adoption checks the marked section and every core file in the reference kit, allowing for line endings. It refuses missing, changed or already managed installations. Resolve mismatches against version history without discarding edits. It does not execute the reference installer.
4. After accepting the preview, apply with the token. Only a private record is created. Now preview `update` or `uninstall` normally in this checkout. Review and share any resulting changes through your project's usual process.

Adoption doesn't claim custom skills, unrelated files or the surrounding project instructions. Because the original file and folder ownership is unknown, removal can leave empty instruction files, blank lines or directories. Old records for removed worktrees have no effect on a different path. Never delete the entire records folder to fix one checkout.

## What gets written

| Scope | Codex | Claude Code (opt-in) |
| --- | --- | --- |
| Project | `AGENTS.md`, `.agents/skills/jstack-*` | `CLAUDE.md`, `.claude/skills/jstack-*` |
| Account | `~/.codex/AGENTS.md`, `~/.agents/skills/jstack-*` | `~/.claude/CLAUDE.md`, `~/.claude/skills/jstack-*` |

An existing `AGENTS.override.md` at the selected level takes the place of `AGENTS.md`, except for a blank account override, which Codex skips. For account installs, custom absolute `CODEX_HOME` and `CLAUDE_CONFIG_DIR` replace the corresponding provider configuration folders; Codex skills still use the user's `.agents` directory. Check what the host loads before applying. For example, if Claude already imports your Codex instructions, check for duplication.

`~` means the operating system user's home folder. Both scopes use `~/.jstack/`:

- `preferences.md` is private to this account, reused across installations and retained after removal. Edit it directly or ask for a preview of the lines to change. The starter flags apply only when creating it.
- `installs/` holds local ownership records keyed by destination. They contain hashes and installation choices, not your original instruction text. Keep them until you uninstall.
- `saved/` holds edited skill files rescued during removal. The preview shows their exact destinations. Review them before reusing them. No account settings are reset.

Project instructions and skills are ordinary Git-visible files. Sharing them is optional and makes them active for other users of that checkout. Ownership records do not travel with commits. To try JStack without touching an existing repository, use a disposable folder. To update, get a trusted newer copy separately, review the differences and use its update command in the same scope. There is no background update service.

## Preserve your changes

The optional `--start` draft is for a project install or update, never account scope. It creates a project-owned `JSTACK.md` and optionally a skill in `.agents/skills/project-*/` and, when selected, `.claude/skills/project-*/`. Existing destinations are not overwritten. The installer never manages these files again. If you add a provider later, review and add the custom skill to that provider separately. Removing JStack leaves the brief and custom skills in place and those skills can still run. Review them separately if you also want them removed.

Keep your own instructions before or after the marked JStack section. Updates replace only the managed section. They keep modified or deleted skill files as local choices and report them. Compare skipped files with the new kit before relying on new behavior. To resume managed updates, restore the original installed version of that file first.

If you undid setup through Git, deleted the files, or interrupted the first install, preview uninstall in the original scope. The installer prints the record path, leaves an already absent section alone and accounts for any remaining files. Check the listed paths, apply that cleanup, then start again. For a branch switch, first return to the branch where you installed JStack.

If an update was interrupted, first repeat the preview with the same kit. For files already under management it recognizes both the last recorded version and the exact incoming version. It does not claim unrecorded files. Check any unowned collisions or leftover temporary files against the kit before moving them aside.

If a section was edited or one marker is missing, stop. Preserve the edits separately, move custom instructions outside the section and restore the exact block from the original kit or version history before retrying. Never replace a whole existing instruction file to fix one section. Linked paths, non-text files and unowned collisions need separate inspection.

If you move the folder, change provider homes or lose the receipt, JStack won't guess which files it owns. Restore the original location and record if possible, or adopt an exact project installation as above. For manual recovery compare against the exact kit version, keep local changes, remove only confirmed JStack sections and files, and check a new session. Never delete entire provider folders.
