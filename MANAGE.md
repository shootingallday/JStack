# Manage JStack in T3 Code

Use [Onboard](skills/jstack-onboard/SKILL.md) first. For native Aside use [Aside maintenance](ASIDE.md#update-or-remove). The commands below are for agents working from a trusted source kit on the intended host. An installed guide isn't the installer. Keep a trusted source copy or retrieve that version from the [releases](https://github.com/shootingallday/JStack/releases) when requested.

## Preview and apply

Node 22.16+ is required. From the kit folder, choose one preview:

| Task | Command |
| --- | --- |
| Install for your user | `node jstack.mjs install --global --providers codex,claude --models "FILE"` |
| Change just the allocation | `node jstack.mjs models --models "FILE"` |
| Update from this kit | `node jstack.mjs update --global` |
| Add an instruction host | `node jstack.mjs update --global --providers opencode` |
| Uninstall | `node jstack.mjs uninstall --global` |

The preview lists changes without writing. Show the actual routing decisions and any conflicts in T3. On approval, repeat the exact command with `--apply TOKEN` from that preview. Changes to the planned content invalidate approval. If there are no changes, don't apply. Close concurrent writers first.

## Where files go

Use a comma-separated list of the supported hosts actually in use. New installs default to Codex without a list. An update adds to the existing hosts. Reuse original environment overrides on update and removal.

| Host | Instructions | Skills |
| --- | --- | --- |
| codex | `~/.codex/AGENTS.md` or active `AGENTS.override.md`; respects CODEX_HOME | `~/.agents/skills/` |
| claude | `~/.claude/CLAUDE.md`; respects CLAUDE_CONFIG_DIR | `skills/` in the same configuration directory |
| opencode | `~/.config/opencode/AGENTS.md`; respects XDG_CONFIG_HOME | Shared `~/.agents/skills/` |
| antigravity | `~/.gemini/GEMINI.md` | `~/.gemini/antigravity-cli/skills/` |

Provider names here are file layouts, not model identifiers. Confirm the T3 connection uses these files. Other models can participate through T3 delegation without a direct instruction install. The installer doesn't change provider settings, shell profiles, Git hooks, T3 settings, account access or linked machines.

The private `~/.jstack/` folder holds:

- `models.md`: approved provider instances, models, effort and routing, not credentials or memory. A new install without a draft uses the current approved model, a separate review session and no fallbacks. An existing allocation is kept unless you supply a replacement. Only copy routing choices to a new machine after checking them there.
- `tools/`: the two [recording](tools/agent-take/README.md) and [secret](tools/set-secret/README.md) helpers on global installs. Use the absolute path to `~/.jstack` in place of `<kit>` in their examples.
- `installs/`: local ownership records, including hashes of managed files. Keep these for updates and removal.
- `saved/`: backups of previous instructions and replaced allocations, and locally edited skills or tools saved on removal. Keep these private.

## Preserve your changes

JStack owns its marked section and the files it installs. Unrelated instructions and custom skills stay in place. An edited managed section or unowned file at the same path blocks changes. Review it with the owner, back it up and separate custom work from the original managed section before retrying. Don't delete a competing workflow or force a collision.

A locally changed or missing managed file is reported as KEEP on update. Compare it to the incoming kit. To repair, restore the exact file from the originally installed version or accept the incoming file after backing up the change, then preview again. Uninstall removes managed sections, skills and global helpers but retains models, backups and project work. Use the backup path printed at preview to recover previous text without overwriting later edits.

## Existing projects and version 1

An existing global install can preview `update --global` directly. Old `preferences.md` files are left alone, not read as routing or instructions. Review custom preferences with the owner if relevant. A local project installation can shadow global rules. Migrate deliberately; don't remove shared team instructions just to install on one machine.

Use `--project "PATH"` instead of `--global` for an explicitly project-scoped install, update or uninstall. This writes project instructions and skills visible to Git. Use `--claude` for both Codex and Claude layouts. For a [project-owned brief or skill](START.md), avoid installing a second set of rules on top of a global installation.

## Maintain a shared installation

On another machine or checkout, use `node jstack.mjs adopt --project "PATH" --from "ORIGINAL_KIT"` (add `--claude` for both). Use the exact trusted original version outside the destination. This verifies the section and managed files before recording local ownership. It doesn't take over other instructions or project skills. If verification fails, reconcile with the original version first. Then preview the desired update or removal through the team's normal Git process. Never copy installation receipts between machines.
