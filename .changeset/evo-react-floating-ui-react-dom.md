---
"@evo-web/react": patch
---

Declare `@floating-ui/react-dom` as a dependency. The type declarations of `useExpander` reference it, and it was only resolvable through npm hoisting, so strict package managers such as pnpm could not resolve those types.
