---
type: dx
impact: low
effort: low
site: packages/ebayui-core/src/common/menu-utils/index.ts › isDisabled
---

# Give ebayui-core menu-utils isDisabled an explicit return type

`isDisabled` infers its return type as Marko's non-exported global `AttrBoolean`, so the published `.d.ts` emits `import("@marko/runtime-tags/tags-html").AttrBoolean`. Consumers get `@marko/runtime-tags` only transitively through the `marko` peer, and under pnpm the build needed an empty `import type {}` plus a devDependency to compile. Annotating the method as `MenuItem["disabled"]` would emit a local type and let both workarounds go. Only ebayui-core was checked; evo-marko builds cleanly.

Check: `pnpm --filter ./packages/ebayui-core run build`, then `grep runtime-tags packages/ebayui-core/dist/common/menu-utils/index.d.ts`
