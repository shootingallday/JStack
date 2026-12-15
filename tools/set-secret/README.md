# Save a T3 secret to `.env`

Use this optional helper from a trusted project on the same machine as T3 Code. It runs with Node.js 22+ and needs no packages. The result is **plain text on disk**, not a secret vault.

1. In a Git worktree, make sure `.env` is ignored and untracked. The helper checks with Git before saving. Outside Git, keep the folder private and exclude `.env` before sharing it.
2. Ask the agent to call `request_secret` with `delivery: "file"`. Enter one value in the private card, never in chat.
3. Have the agent run this command from the project folder. Replace the placeholders with the kit folder and the absolute file path returned by T3, not the value.

```sh
node "<kit>/tools/set-secret/set-secret.mjs" API_KEY --file "<T3 delivery path>"
```

The helper reads the file directly. It prints neither the value nor the file contents. Do not preview the delivery file or print `.env` to verify the result. The helper leaves the delivery file to T3. The default `secretRef` is for T3 tools, not this command.

It replaces all assignments for that name with one at the end of `.env`. Use single-line UTF-8 assignments, blank lines and comments. It preserves spaces in the secret, removes one final line ending and checks that Node reads the exact value back. Other loaders can interpret quotes or expand variables differently.

Linked files, shared hard links and conflicting writes are refused. A temporary `.env.lock` directory protects the update. After an interrupted run, check that no writer is active before removing a leftover lock. It can contain secrets. On Unix the new file has owner-only permissions. On Windows, use a folder with private access permissions.
