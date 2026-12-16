---
type: cleanup
impact: low
effort: med
site: packages/skin/src/sass/field/field.scss › .field__control
---

# Decide whether `.field__control` should stay a required part of field markup

`.field__control` only has an effect in three places: spacing before an inline `span.field__description`, the `.field__row` table layout, and `.field__control--fluid`. In the common case (a control with a label, or a description below it) it does nothing, yet Skin's checkbox, radio, textbox and field stories put it on every control, and evo-marko's `evo-checkbox`, `evo-radio`, `evo-tri-state-checkbox` and `evo-character-count` examples pass it as a class, exposing a Skin class in component docs. Since `<evo-field>` can't add a class to the control in its body (only per-control field components, as proposed in #1031, could), the fix belongs in Skin: make the three rules work without it, or keep it only for those layouts, and drop it from the other examples. Checked `skin` and `evo-marko`; `evo-react` was not checked.

Check: `grep -n "field__control" packages/skin/src/sass/*/*.scss` lists every rule that reads it; remove the class from `packages/skin/src/sass/checkbox/stories/checked.stories.js` and render it with Skin's CSS to see no change.
