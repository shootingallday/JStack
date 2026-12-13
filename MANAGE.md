# Managing an installation

Use a trusted JStack copy and Node.js 22.16 or newer. Run these commands from the kit, not the destination. Replace `PATH` with the actual project folder. The installer uses only Node's built-in modules. It doesn't fetch code, run hooks, change provider settings, stage files or sign you in.

| Goal | Preview |
| --- | --- |
| Start in one project | `node jstack.mjs install --project "PATH"` |
| Start with short answers and a plan before edits | `node jstack.mjs install --project "PATH" --style brief --pace confirm` |
| Use both providers from the start | `node jstack.mjs install --project "PATH" --claude` |
| Add Claude Code later | `node jstack.mjs update --project "PATH" --claude` |
| Update all installed providers from this kit | `node jstack.mjs update --project "PATH"` |
| Remove all installed providers in this scope | `node jstack.mjs uninstall --project "PATH"` |
| Install for this computer's user | `node jstack.mjs install --global` |

For account-wide updates or removal, also replace `--project "PATH"` with `--global`. This affects other projects, not other operating system users. Avoid overlapping scopes unless you want both sets of instructions. Switching scope? Remove the old installation first, then preview the new one.

Review the file list and [workflow](workflow.md). To apply, repeat the preview command with `--apply` and the value it printed. The value identifies a plan, not a credential. If inputs changed, preview again. A preview that says “No changes” needs no second step. Close other editors or agents modifying these same files before applying.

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

Keep your own instructions before or after the marked JStack section. Updates replace only the managed section. They keep modified or deleted skill files as local choices and report them. Compare skipped files with the new kit before relying on new behavior. To resume managed updates, restore the original installed version of that file first.

If you undid setup through Git, deleted the files, or interrupted the first install, preview uninstall in the original scope. The installer prints the record path, leaves an already absent section alone and accounts for any remaining files. Check the listed paths, apply that cleanup, then start again. For a branch switch, first return to the branch where you installed JStack.

If an update was interrupted, first repeat the preview with the same kit. For files already under management it recognizes both the last recorded version and the exact incoming version. It does not claim unrecorded files. Check any unowned collisions or leftover temporary files against the kit before moving them aside.

If a section was edited or one marker is missing, stop. Preserve the edits separately, move custom instructions outside the section and restore the exact block from the original kit or version history before retrying. Never replace a whole existing instruction file to fix one section. Linked paths, non-text files and unowned collisions need separate inspection.

If you move the folder, change provider homes or lose the receipt, JStack won't guess which files it owns. Restore the original location and record if possible. For a shared checkout without a receipt, use the project's normal version control process to review or revert the shared installation. For manual recovery compare against the exact kit version, keep local changes, remove only confirmed JStack sections and files, and check a new session. Never delete entire provider folders.
