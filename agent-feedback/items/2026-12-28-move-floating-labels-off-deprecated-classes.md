---
type: cleanup
impact: medium
effort: medium
site: packages/evo-react/src › input, combobox floating labels
---

# Move the remaining floating labels off deprecated Skin markup

Skin's floating label now takes its state from its control with CSS. Its JavaScript-toggled state classes, and a combobox that is its own `floating-label` instead of being wrapped in one, are deprecated and removed in the next Skin major.

`@evo-web/react`'s input and combobox still set the state classes through `makeup-floating-label`. They should drop them and give their controls a placeholder (`" "` when there is none), ideally by moving floating labels into a field component as evo-marko's `evo-field` does.

Check: `git grep -n "floating-label__label--\|makeup-floating-label" -- packages/evo-react` returns nothing, and no `combobox` element in it also has the `floating-label` class.
