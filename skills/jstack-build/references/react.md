# React (19.3, React Compiler 1.x, checked 2026-11-27)

## Writing it

- **The compiler memoizes.** New components have no `useMemo`, `useCallback` or `memo`, except a value that feeds an effect's deps and must stay stable. Existing memo calls stay: removing them changes the compiler's output.
- **A compiler lint error is a component the compiler skipped without a word.** Fix the code it points at (mutated props, refs read in render, `Date.now()` in render).
- **Newer APIs over the old patterns:** `useEffectEvent` for the non-reactive part of an effect (never to quiet `exhaustive-deps`); `use(browser())` inside `<Suspense>` over a `mounted` flag or `typeof window`; `<Activity mode="hidden">` for tabs the user comes back to; `<Fragment ref>` over a wrapper `div`; `<ViewTransition>` for animation, which runs only on Transition updates. Since 19.3 separate Transitions render on their own.
- **Promises for `use()` are made outside render;** one created in the component body suspends forever.
- **`react-server-dom-*` at 19.0.1, 19.1.2, 19.2.1 or later.** Earlier Server Components builds have an unauthenticated remote code execution bug.

## Working on it

- **Compiler on Vite 8:** `@vitejs/plugin-react` 6 with `react({ compiler: true })` and `oxc-transform-react` (experimental). The supported route is `@rolldown/plugin-babel` with `reactCompilerPreset()`, slower.
- **Pin the compiler to an exact version** (`bun add -d --exact babel-plugin-react-compiler`); a new version can change when effects fire.
- **The compiler's lint rules exist only in `eslint-plugin-react-hooks`;** oxlint has only `rules-of-hooks` and `exhaustive-deps`. Load the plugin through oxlint's `jsPlugins` (alpha), or run ESLint with only that plugin:

  ```json
  { "jsPlugins": ["eslint-plugin-react-hooks"], "rules": { "react-hooks/set-state-in-effect": "error", "react-hooks/refs": "error", "react-hooks/purity": "error", "react-hooks/immutability": "error", "react-hooks/static-components": "error" } }
  ```

- **Profile in Chrome's React Performance Tracks on a production build;** dev mode renders twice.
