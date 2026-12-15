# CSS and Tailwind (Tailwind CSS 4.3, checked 2026-11-27)

## Writing it

- **v4 syntax, not the v3 in most training data:** config in CSS (`@import "tailwindcss";` plus `@theme { ... }`), variable shorthand `bg-(--brand)`, not `bg-[--brand]`.
- **`border` and `divide` get a color;** their v4 default is `currentColor`.
- **`hover:` pairs with `focus-visible:` or `active:`;** v4 applies `hover:` only on devices that can hover.
- **Tailwind alone,** no Sass, Less or CSS Modules. In a Vue or Svelte `<style>`, `@reference "../app.css"` makes `@apply` work.
- **4.3:** `inset-s-*` and `inset-e-*` over `start-*` and `end-*`; scrollbar utilities over `::-webkit-scrollbar`.
- **Layout shift (CLS) stays at 0.1 or less,** measured end to end from `layout-shift` entries in the e2e browser after load and after each interaction.

## Working on it

- **Vite apps use `@tailwindcss/vite`;** webpack and Turbopack apps use `@tailwindcss/webpack` (4.2+), not PostCSS.
- **Keep `.scratch/` in `.gitignore`** so agents' scratch files aren't scanned for classes; `@source not "../generated"` for big generated folders git doesn't ignore.
- **v3 code upgrades with `npx @tailwindcss/upgrade`,** then every page gets a look: renamed utilities and new defaults change pages with no error.
