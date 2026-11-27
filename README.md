# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

---

## Responsive design system

The site is **mobile-first**: base CSS targets phones, and `min-width` media
queries enhance upward. Tokens live in `src/index.css`.

| Breakpoint | Target | What changes |
| --- | --- | --- |
| base (320px+) | phones | single column, hamburger menu, 2×2 stats |
| 481px+ | large phones | inline buttons, row meta |
| 600px+ | small tablets | 2-column skills / approach grids |
| 769px+ | tablets | desktop nav, 4-col stats, row layouts |
| 1025px+ | laptops / desktops | 3-col skills, 4-col approach, side-by-side hero/about/education |
| 1800px+ | large screens | root font-size 18px (everything is `rem`, so the layout scales) |
| 2400px+ | 4K | root font-size 20px |

Conventions:

- Display headings use fluid `clamp()` sizes and **`em` letter-spacing**, so the
  tight editorial look scales instead of crushing on small screens.
- Spacing comes from `--gutter`, `--section-y` and `--block-y`.
- Hover effects are wrapped in `@media (hover: hover)` (no sticky hover on touch).
- Card hover lift uses `top` because GSAP writes inline `transform`/`translate`.
- Animations are skipped when `prefers-reduced-motion: reduce` is set.
