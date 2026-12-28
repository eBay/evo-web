---
"@ebay/skin": minor
---

Floating labels now take their state from their control with CSS, so they are right before any JavaScript runs. A label sits inline while its textbox, textarea, combobox input or select is empty and unfocused, and floats otherwise. With `prefers-reduced-motion: reduce`, or with the new `floating-label__label--static` modifier, it always floats; its disabled and invalid styles follow the control's `disabled` and `aria-invalid="true"`. The control needs a placeholder, even `" "`, to sit inline, so a control without one keeps its label floating, and an empty select needs a selected option with no value and no text. Labels over a textarea always use the opaque style, so text scrolled under them stays hidden (#1130).

The `floating-label__label--inline`, `--focus`, `--animate`, `--disabled` and `--invalid` modifiers, and `floating-label--large` and `floating-label--opaque`, are deprecated and will be removed in the next major version. They still win where they are set. Markup without them changes in two ways: a label whose control has a placeholder now sits inline while the control is empty, and a filled label uses the focus color.
