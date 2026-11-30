---
type: bug
impact: med
effort: low
site: packages/skin/src/sass/item-tile/item-tile.scss › .item-tile
---

# Stop placing the item tile root in a `body` grid area

`.item-tile` sets `grid-area: body` on its root as well as on `.item-tile__body`. The root's value applies to the consumer's grid, so tiles that are direct children of a grid all land in the same implicit cell and overlap. `item-tile-group` is unaffected because each tile sits inside an `<li>`. Removing the declaration from the root should fix it; confirm no consumer places the root in its own `body` area first. Checked in `skin`; `ebayui-core` and `ebayui-core-react` render the same root class but were not run.

Check: render two `<div class="item-tile">` elements directly inside `<div style="display:grid;grid-template-columns:1fr 1fr;width:400px">` with `dist/item-tile/item-tile.css`. Both have the same `getBoundingClientRect()` x and y. With `.item-tile { grid-area: auto }` they sit side by side.
