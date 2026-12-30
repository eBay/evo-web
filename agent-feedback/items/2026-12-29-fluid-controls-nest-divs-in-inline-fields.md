---
type: bug
impact: low
effort: medium
site: packages/evo-marko/src/tags › evo-input, evo-combobox fluid wrappers; packages/evo-react/src › input, combobox
---

# Fluid controls render a `div` even inside an inline field

A fluid `evo-input` or `evo-combobox` (and `EvoInput` / `EvoCombobox`) switches its wrapper to a `div`, and the combobox always renders a `div` listbox. Inside an inline field, whose root is a `span`, that nests a `div` in a `span`, which is invalid HTML. Browsers render it, but it's easy to produce by accident. A fluid control in an inline field is also a contradiction, so either the controls should render `span`s with Skin making them fill the line, or fluid controls should require a block field.

Check: rendering `<evo-field|{ control }|><@label>Name</@label><evo-input ...control fluid/></evo-field>` produces no `div` inside the `span.field`.
