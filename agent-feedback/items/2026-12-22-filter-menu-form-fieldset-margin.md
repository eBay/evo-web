---
type: bug
impact: low
effort: low
site: packages/skin/src/sass/filter-menu/filter-menu.scss › .filter-menu-form__items
---

# Reset the fieldset margin on the filter menu form items

`filter-menu-form__items` is a `<fieldset>` in the Skin `formVersion` and `RTL` stories, as it already was in the hand-written Filter Menu docs demo. Skin's global reset removes a fieldset's border and padding but not its margin, so the browser default `margin: 0 2px` remains. The fieldset keeps its parent's full width, so the 2px start margin shifts the item list 2px over and it overhangs `filter-menu-form` by 2px at the end. A `margin-inline: 0` on `.filter-menu-form__items` (or a global fieldset margin reset) would fix it. Only Skin was checked.

Check: on `/components/filter-menu/css`, compare the `.filter-menu-form__items` fieldset's bounding box with its parent `.filter-menu-form`; both are 144px wide, and the fieldset starts 2px later and ends 2px past the parent.
