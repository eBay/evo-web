---
"@ebay/skin": patch
"@ebay/ebayui-core": patch
"@ebay/ui-core-react": patch
"@evo-web/marko": patch
---

A floating label wraps a combobox the same way it wraps a textbox or select. A combobox with the `floating-label` class on itself is deprecated and still works until the next major version. The deprecated `floating-label__label--inline` now sits at the large offset inside a large control without needing `floating-label--large`.

`ebay-textbox`, `ebay-select` and `ebay-combobox` in `@ebay/ebayui-core`, and `EbayTextbox`, `EbaySelect` and `EbayCombobox` in `@ebay/ui-core-react`, leave their floating labels to Skin's CSS and no longer depend on `makeup-floating-label`. A control with a floating label and no `placeholder` gets `" "`, so its label is in place before any JavaScript runs, and a select's empty option with text now shows that text under a floating label. Their comboboxes are now wrapped in the floating label like the textbox and select. `EbaySelect` sets `aria-invalid` on the select when `invalid` is set. `opaqueLabel` and `opaque-label` are deprecated, as a label over a textarea is opaque without them, and so are `onFloatingLabelInit` and `on-floating-label-init`, as floating labels no longer initialize; they still fire on mount and update. Both packages now need `@ebay/skin` 19.42.0 or later, which has the CSS they rely on.

`@evo-web/marko` drops its unused `makeup-floating-label` dependency.
