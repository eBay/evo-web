---
"@evo-web/marko": minor
---

Add `<evo-field>` and `<evo-fieldset>`. `<evo-field>` lays out a control, inline by default or as a block with `layout="block"`, with an `@label` and an `@description`. Its body receives `control`, the attributes to spread on the control (`id`, given as `controlId` or generated, `aria-describedby`, `required` and `disabled`), and `invalid`. `required` and `disabled` also mark the label. `@label`'s `position` is `"top"` (the default), `"start"` or `"end"`. An `@description` with `a11yErrorText` is an error: it shows an icon named by that text as well as color. A nested `@end` sits at the end of the description row, such as a character count. `invalid` is true when the description is an error. `<evo-fieldset>` groups controls under an `@legend`, described by its `@description`. `evo-input` now keeps an `aria-describedby` passed to it, alongside its prefix and postfix text.
