---
"@evo-web/marko": patch
"@ebay/skin": patch
---

`<evo-field>` draws floating labels: `<@label position="floating">` puts the label inside the control, raised once the control has focus or a value, using Skin's CSS so it is right before any JavaScript runs. `evo-textarea`, `evo-select` and `evo-combobox` remove `floatingLabel`, and `evo-textarea` removes `floatingLabelStatic` and `opaqueLabel`; wrap them in `<evo-field>` instead.

A `div.floating-label` now fits its control unless the control is fluid, so a long label in a block field truncates inside the control instead of running past it.
