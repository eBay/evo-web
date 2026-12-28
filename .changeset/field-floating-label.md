---
"@evo-web/marko": patch
---

`<evo-field>` draws floating labels: `<@label position="floating">` puts the label inside the control, raised once the control has focus or a value, using Skin's CSS so it is right before any JavaScript runs. `evo-textarea`, `evo-select` and `evo-combobox` remove `floatingLabel`, and `evo-textarea` removes `floatingLabelStatic` and `opaqueLabel`; wrap them in `<evo-field>` instead.
