---
type: bug
impact: med
effort: low
site: packages/skin/src/sass/item-tile/item-tile.scss › .item-tile__body
---

# Keep a three-line item tile title from pushing the subtitle over the price

At 768px and wider, `.item-tile__body` fixes its title row at 70px, which fits a two-line title and the subtitle. `.item-tile__title` still clamps at three lines outside `.item-tile-group`, which lowers the clamp to two. In a standalone gallery tile with a three-line title, the subtitle overflows the row and covers the first line of `.item-tile__section-tertiary`. Either let the row grow with `minmax(70px, auto)` or use the same clamp as the group. Checked in `skin`; `ebayui-core` and `ebayui-core-react` use the same CSS but were not run.

![Item tile with a three-line title, where the subtitle overlaps the price](2026-11-30-item-tile-title-overlaps-price.png)

Check: in the Skin Storybook, open Item Tile > Gallery View in a viewport at least 768px wide, then set `width: 120px` on the `.item-tile` element. The title wraps to three lines and "Brand new" overlaps "$29.99".
