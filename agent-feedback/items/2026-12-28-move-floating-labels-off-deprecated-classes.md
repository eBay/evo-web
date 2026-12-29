---
type: cleanup
impact: medium
effort: medium
site: packages/ebayui-core/src/components/ebay-textbox › floating label; packages/ebayui-core-react/src/common/floating-label-utils
---

# Move floating labels off the deprecated Skin state classes

Skin's floating label now takes its state from its control with CSS, and `floating-label__label--inline`, `--focus`, `--animate`, `--disabled`, `--invalid`, `floating-label--large` and `floating-label--opaque` are deprecated, to be removed in the next Skin major. `ebay-textbox`, `ebay-select` and `ebay-combobox` in `@ebay/ebayui-core`, and `ebayui-core-react`'s `floating-label-utils` with its textbox, select and combobox, still set these classes from JavaScript (through `makeup-floating-label` in ebayui-core). They keep working until the major, but should drop the classes and give their controls a placeholder (`" "` when there is none) before then. `@evo-web/react`'s floating labels need the same change, ideally by moving them into a field component as evo-marko's `evo-field` does.

Check: `git grep -l "floating-label__label--" -- packages/ebayui-core/src packages/ebayui-core-react/src packages/evo-react/src` returns nothing.
