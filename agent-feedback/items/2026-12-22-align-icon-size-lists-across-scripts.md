---
type: bug
impact: low
effort: low
site: packages/skin/scripts/generate-images.ts › supportedSizes
---

# Align the supported icon size lists across the Skin and framework icon scripts

Skin's `supportedSizes` is 12, 16, 18, 20, 24, 32, 48, 64. `ebayui-core`'s `iconSizes` adds 30 and 40; `evo-marko`'s has 30 and 40 but no plain 48; the `evo-icon` skill lists 30 and 40 as valid. Because Skin lacks 40, `hand-swipe-40`, `star-empty-40` and `star-filled-40` get `size: undefined` in `src/data/icons.json`, so the docs gallery (`src/routes/_index/components/icon/tags/icon-list.marko`) renders them with `class="icon icon--undefined"`. Checked Skin, `ebayui-core` and `evo-marko`; the two React generators do not keep a size list.

Check: `node -e 'const j=require("./src/data/icons.json");console.log(j.icons.list.filter(i=>/-40$/.test(i.name)))'` shows `size: undefined` for all three.
