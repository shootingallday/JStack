# TypeScript (7.0.2, checked 2026-11-27)

- **Type check with `typescript@7`,** whose `tsc` is the native compiler; `tsgo` and `@typescript/native-preview` are old names. Check the interaction between Bun's global store and `@types/bun` if TS2688 appears. Measure before enabling `incremental`.
- **tsconfig.** TS 7 already turns on `strict`, `module: esnext` and `noUncheckedSideEffectImports`. Add these for Bun; Node swaps three lines ([Node](node.md)):

  ```json
  "target": "esnext",
  "module": "preserve",
  "types": ["bun"],
  "noEmit": true,
  "verbatimModuleSyntax": true,
  "erasableSyntaxOnly": true,
  "noUncheckedIndexedAccess": true,
  "exactOptionalPropertyTypes": true,
  "noImplicitOverride": true,
  "noFallthroughCasesInSwitch": true
  ```

- **`types` defaults to `[]`,** so `process` or `Bun` is missing until named. Never `["*"]`, which brings back the scan of every `@types` package.
- **Erasable syntax only:** `as const` objects over `enum`, plain fields over parameter properties, no value `namespace` or `import x =`. Node's type stripping can't run them.
- **`tsc some-file.ts` in a folder with a tsconfig is an error.** Run `tsc -p .` and read that file's errors.
- **Many agents type-checking at once: `--checkers 2` or `--singleThreaded`.** Each `tsc` starts 4 checker threads.
- **Lint and format with oxlint and oxfmt, or Biome alone.** Turn on oxlint's type-aware `typescript/no-floating-promises`; `tsc` passes an unawaited `save()`.
- **Apps on Vite plugins use Vite 8** (Rolldown built in). A page with no plugins goes on `Bun.serve` ([Bun and Hono](bun-hono.md)).
- **Vue, Svelte, Astro, MDX and Angular keep TS 6 for the editor;** TS 7 has no API yet. Install both:

  ```json
  "@typescript/native": "npm:typescript@^7.0.2",
  "typescript": "npm:@typescript/typescript6@^6.0.2"
  ```

- **`Map.getOrInsertComputed`, `RegExp.escape` and `Temporal`** run on Node 26 and Bun 1.4. Node 24 has only `RegExp.escape`.
