---
type: dx
impact: low
effort: low
site: packages/*/package.json › scripts
---

# Convert package-level scripts and helpers from npm to pnpm

The pnpm migration only changed commands that broke (npm workspace flags, lockfile commands). Package-level scripts in skin, ebayui-core, ebayui-core-react, evo-react and evo-storybook-addon-theme still chain `npm run`/`npm test`, and helpers shell out to npm: `packages/skin/scripts/generate-bundle.ts` (`npm run build:css`), `packages/ebayui-core/scripts/check-postpublish.js` (`npm run postpublish`) and `packages/evo-marko/scripts/import-svg.ts` (`npx prettier`). They work after a pnpm install, but contributors then need npm on PATH and see two package managers in one repo. Convert them in a dedicated PR. Leave the `npm ci` in `ebayui-core-react` smoke tests alone: those fixtures are standalone consumer projects with their own `package-lock.json`.

Check: `grep -n -E '\bnpm |npx ' packages/*/package.json packages/*/scripts/*`
