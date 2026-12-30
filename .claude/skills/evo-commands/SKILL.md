---
name: evo-commands
description: Quick reference for npm scripts and testing patterns in the evo-web monorepo.
---

# Evo-Web Development Commands

Quick reference for npm scripts and testing patterns in the evo-web monorepo.

## Root-Level Commands

```bash
# Install dependencies (includes Playwright with chromium)
pnpm install

# Build all packages in correct order + run tests
npm run build

# Build site for publishing to _site directory
npm run deploy

# Lint CSS/SCSS
npm run lint

# Test (only for individual packages, NOT for validating build)
npm test

# Start local development site (Marko-Run docs)
npm start

# ⚠️ NEVER RUN THESE - GitHub Actions only:
# npm run change     # Triggers changeset prompts - agents can't interact
# npm run version    # GitHub Actions only - updates versions
# npm run release    # GitHub Actions only - publishes to npm
```

## Package-Specific Commands

```bash
# Components read Skin from packages/skin/dist: rebuild it after Skin changes.
# Use Skin's full build; its build:css deletes the rest of dist/
# Build specific package (useful for single-package development)
pnpm --filter ./packages/skin run build
pnpm --filter ./packages/ebayui-core run build
pnpm --filter ./packages/evo-marko run build
pnpm --filter ./packages/ebayui-core-react run build
pnpm --filter ./packages/evo-react run build

# Test specific package
pnpm --filter ./packages/ebayui-core test

# Test one component (path is relative to the package)
pnpm --filter ./packages/evo-marko test src/tags/evo-button
pnpm --filter ./packages/evo-react test src/button

# Update visual snapshots (Marko packages)
pnpm --filter ./packages/ebayui-core run update-snapshots

# Update one test's snapshots: --update goes after the paths, since
# vitest's -u takes a value and swallows the path, updating the whole suite
npx vitest run src/tags/evo-button --update

# Start Storybook (per package)
pnpm --filter ./packages/skin run storybook
pnpm --filter ./packages/ebayui-core run storybook
pnpm --filter ./packages/ebayui-core-react run storybook
```

## Test File Locations & Patterns

**Marko component test structure:**

- `test/test.browser.js` - Browser tests with Playwright (Vitest)
- `test/test.server.js` - Server-side rendering tests (Vitest)

**React component test structure:**

- `__tests__/index.spec.tsx` - Vitest with @testing-library/react (jsdom)

### Run Individual Test Files

```bash
# Marko browser test
npx vitest run packages/ebayui-core/src/components/ebay-button/test/test.browser.js

# React test
npx vitest run packages/ebayui-core-react/src/ebay-button/__tests__/index.spec.tsx
```
