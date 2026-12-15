---
type: a11y
impact: med
effort: low
site: packages/skin/src/sass/field/stories/stacked.stories.js › descriptions
---

# Name the listbox button in the stacked field `descriptions` story from its label

The "Listbox Button Field - Error" label has `for="field-listbox-button-1"`, which points at the hidden `<select class="listbox__native">`, not the visible button. Clicking the label does not reach the control, and the button's name leaves out the label text. The `listboxButtonError` story in the same file was fixed for the same defect: give the label an id, drop its `for`, and set `aria-labelledby` on the button to the label, the `button__label` prefix and the `button__text` value, as `evo-listbox-button` does. Skin only; the story is not on a docs page.

Check: run axe-core or the accessibility tree on `skin-field-stacked--descriptions` in Skin Storybook; the listbox button's accessible name does not include "Listbox Button Field - Error".
