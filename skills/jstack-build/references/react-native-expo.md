# React Native with Expo (Expo SDK 58, React Native 0.88, FlashList 2, checked 2026-11-27)

## Writing it

- **New Architecture only;** replace libraries that need the old bridge. React Compiler is on in new Expo apps ([React](react.md) applies).
- **FlashList 2 for long lists.** No `estimatedItemSize` (v2 measures), `getItemType` when rows differ, no `key` props inside a row (a row mapping an array uses `useMappingHelper().getMappingKey`), and row state through `useRecyclingState(initial, [item.id])`, since a recycled row keeps its `useState`. Fully native lists: `@expo/ui` `List`, `LazyVStack`, `LazyColumn` (SDK 58).
- **`expo-image`:** `recyclingKey={item.id}` in recycled lists. Its disk cache ignores `Cache-Control`, so a changed image gets a new URL (`?v=2`).
- **`EXPO_PUBLIC_*` ships as plain text,** read only as `process.env.EXPO_PUBLIC_X`; bracket access and destructuring come out `undefined`.
- **Removed or changed in 0.87–0.88:** `InteractionManager` (use `requestIdleCallback`); deep imports from `react-native/Libraries/*` are type errors; refs are `ViewInstance`, `TextInputInstance` and so on.
- **Expo Router renders web pages on the server by default;** `web.output: "static"` for a static site.
- **Android apps target API 36,** required for new apps and updates since 31 August 2026.

## Working on it

- **Local builds before EAS builds;** EAS builds cost money. With EAS, ccache through `EAS_USE_CACHE=1`.
- **Worktrees can share one native build** through `buildCacheProvider: "eas"` with `eas-build-cache-provider`: `npx expo run:ios|android` downloads a build with the same native fingerprint, so a JS-only worktree never runs Xcode or Gradle. It uploads builds to EAS, so confirm the upload and any cost with me before turning it on.
- **One Metro per worktree on its own port** (`npx expo start --port 8082`).
- **Cold Metro bundles through the Rust transformer:** `experiments.noxcturnalTransformWorker: true` (experimental; off with custom Babel plugins).
- **Bun's isolated installs break some React Native libraries:** when a native build fails, `bun pm why react-native` shows duplicates; hoist that app only.
- **`@expo/agent-cli`:** `status` checks Expo Go compatibility, `smoke` starts the app, screenshots it and stops.
- **Release builds:** speed is measured there, and Android's R8 can strip a module reached only by reflection, so the release build gets its own end-to-end run.
- **On SDK 57, `expo@57.0.17` or later.**
