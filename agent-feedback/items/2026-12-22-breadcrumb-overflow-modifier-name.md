---
type: cleanup
impact: low
effort: med
site: packages/skin/src/sass/breadcrumbs/breadcrumbs.scss › nav.breadcrumbs.breadcrumb--overflow
---

# Rename the `breadcrumb--overflow` modifier to `breadcrumbs--overflow`

The overflow modifier names the block `breadcrumb` while the block is `breadcrumbs`, so it breaks the BEM rule that a modifier carries its own block's name. Skin styles it, `evo-marko` (`evo-breadcrumbs`) and `ebayui-core` (`ebay-breadcrumbs`) emit it, and the Skin overflow stories use it, so a rename is a public selector change: add `breadcrumbs--overflow` alongside the old name in a minor, and drop `breadcrumb--overflow` in the next major.

Check: `grep -rn "breadcrumb--overflow" packages/skin/src/sass/breadcrumbs packages/evo-marko/src/tags/evo-breadcrumbs packages/ebayui-core/src/components/ebay-breadcrumbs`
