# Node.js (26 LTS, checked 2026-11-27)

- **Check `node --version`** on each target before using a 26-only API such as `Temporal`.
- **Run `.ts` straight with `node file.ts`,** no tsx, ts-node or build step. Type stripping ignores tsconfig: imports carry the real extension (`./db.ts`), and aliases go in `package.json` `"imports": { "#/*": "./src/*" }`, not `paths`. `enum` and parameter properties fail at runtime.
- **Node's tsconfig swaps three lines** of the [TypeScript](typescript.md) block:

  ```json
  "module": "nodenext",
  "types": ["node"],
  "rewriteRelativeImportExtensions": true
  ```

- **Every `fetch` gets `signal: AbortSignal.timeout(ms)`;** Node waits 300 s for headers by default.
- **Env from `--env-file=.env`,** not dotenv; `--env-file-if-exists` for optional overrides. Loader hooks use `module.registerHooks()`.
- **Scripts via `node --run <script>`** in a Node project; under Bun keep `bun run`.
- **`NODE_COMPILE_CACHE=<dir>`** for CLIs and dev servers started over and over; Bun 1.4 reads it too.
- **Code that runs on both uses Bun's `--hot` loop;** `node --watch` restarts the whole process.
- **Containers: `--max-old-space-size-percentage=75`.**
