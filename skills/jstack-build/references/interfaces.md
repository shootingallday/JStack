# Interfaces

Exercise a complete task, not just a screen. Check what survives reload, cancellation, back navigation and a second attempt. Try slow data, empty results, a failed save and unusually long content. Verify keyboard access and focus after errors. Use the build that users receive for performance claims.

## React and Next.js

For an out-of-date view, follow one value from the data source through caches, render and effects. Try two searches whose responses arrive in reverse order. The earlier result must not replace the newer one. Derive display values from current inputs when possible. Reserve effects for synchronization outside rendering; check cleanup on remount. Profile the interaction before adding memoization.

In Next.js, identify what runs during build, on each request and in the browser. Cache behavior varies by router and version. Use the installed documentation. Test a write followed by a reload and a visit from another account with different access. Verify data freshness **and** isolation. Keep server credentials out of client bundles, serialized properties and generated pages. Run the production build locally; a development view can hide a stale prebuilt result.

## CSS and Tailwind

Check the built page at narrow and wide widths, with zoom, keyboard navigation and touch. Reserve space for late images and fonts. Look for shifts after the first interaction, not just on load. Give controls a visible focus state and a usable alternative to hover. Honor reduced-motion preferences.

For missing Tailwind styles, inspect the generated CSS first. Compare the installed major version with its configuration and source scanning rules. Dynamically assembled class fragments may never appear in the output; map valid variants to complete class names. After upgrades, inspect borders, spacing and interactive states even when compilation passes.

## React Native and Expo

Scroll far enough to recycle a list row, then scroll back. Check that selection, text edits and images still belong to the correct item. Test returning from the background during an upload, cold launch from a link and a denied permission. Values embedded in the mobile bundle are public regardless of how they entered the build.

Check native module compatibility with the installed SDK and runtime. Distinguish a JavaScript-only update from a change requiring a new native build. Verify release behavior on the target platform; an emulator or web build may miss device permissions, platform-specific packaging and performance. State exactly which surface was tested.

## Electron and Tauri

Treat the page and native process as separate trust boundaries. Expose narrowly defined actions instead of a general file or command bridge. Validate caller, arguments and allowed locations in the privileged process. In Electron, inspect preload isolation and verify native modules load in the packaged runtime. In Tauri, check command registration and per-window capabilities, including plugin permissions.

Keep slow work off the UI thread. Open, close and reopen a view and check that a single action causes a single event. Release listeners during teardown. Use independent test profiles so single-instance locks, cookies and caches do not collide with a live session. Check the packaged app's assets, permissions and offline startup.
