---
name: jstack-build
description: "Implement a feature, fix a bug, change an existing project or take an issue through verification. For a question or a plan, do not start editing."
---

# Build a change someone can use

Start with a user action and the result they should get. For example, “Export all matching orders, even when the table spans pages.” A request to raise the page size may be a guess about the solution. Check the actual limit. If two plausible outcomes would lead to different products, use [discovery](../jstack-discovery/SKILL.md). Otherwise state the important assumption and proceed.

## Establish a starting point

Read local guidance and inspect the current state, including unfinished edits. On a resumed task, compare the last handoff with the actual files, branch and open review. Avoid concurrent writers. Give parallel runs separate data, ports and build output.

If the project uses issues, find the one tracking this outcome. Create one only where authorized. Keep the goal, acceptance example, key decisions and links there; use the conversation if there is no tracker. One task needs one record, even when several agents contribute.

## Make the smallest complete change

Trace a real example through the system before choosing where to edit. Use [diagnosis](../jstack-diagnose/SKILL.md) for unexplained failures. Check whether correcting a contract or removing work solves more than a patch at the visible symptom.

Prove one path from input to result early. Validate incoming data where it enters, make invalid states hard to represent, and handle failures where recovery is possible. Protect user work when operations fail halfway. Prefer existing project tools. Consult the relevant field guide for specific pitfalls:

- [Services and runtimes](references/services.md): TypeScript, Node, Bun, Hono, Python, FastAPI, Go, Rust, Axum and Tokio.
- [Interfaces](references/interfaces.md): React, Next.js, CSS, Tailwind, React Native, Expo, Electron and Tauri.
- [Data](references/data.md): PostgreSQL, Supabase, SQLite, DuckDB and Redis.
- [AI features](references/ai.md): model calls, tool actions, local inference and search.

## Finish the task

Derive the expected answer separately from the new code. For the export, seed known order IDs and compare the downloaded file with that list, including a match past page one and a record the user cannot access. A success banner or a matching row count misses substitutions.

Run focused checks, then exercise the actual entry point and adjacent behavior at risk. Keep a regression test when it would catch a meaningful future failure. Update stale instructions or hard-to-recover [project knowledge](../jstack-project-context/SKILL.md) alongside the change.

Get [independent review](../jstack-council/SKILL.md) of code changes. Resolve supported objections and recheck affected paths. For authorized delivery, follow [pull requests](../jstack-pr/SKILL.md) and [deployment](../jstack-deploy/SKILL.md) as applicable. Local work can end with a reviewed diff and proof. [Clean up](../jstack-cleanup/SKILL.md) test resources. Tell the user what they can do now, the strongest evidence and any gap that still matters.
