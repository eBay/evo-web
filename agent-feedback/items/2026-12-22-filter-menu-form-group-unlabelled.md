---
type: a11y
impact: med
effort: med
site: packages/ebayui-core/src/components/ebay-filter-menu/index.marko › <div key="menu">
---

# Give the form-variant filter menu a group that exposes its label

In `variant="form"`, `ebay-filter-menu` renders the item list as a role-less `<div class="filter-menu-form__items" aria-label=…>` (`ariaLabel` / `ariaLabelledby`). `role="menu"` is only set outside form mode, so the name sits on a generic element, where `aria-label` and `aria-labelledby` are not supported, and assistive tech never announces it. A set of radios or checkboxes therefore has no group name, which matters most for radios (WCAG 1.3.1, 3.3.2). The Skin `formVersion` and `RTL` stories already use `<fieldset class="filter-menu-form__items">` with a `<legend class="clipped">`; rendering the same in form mode (legend text from `ariaLabel`, or `aria-labelledby` kept on the fieldset) would expose the label natively. `role="group"` with the existing attributes is a smaller fix. A fieldset also needs the margin reset in `2026-12-22-filter-menu-form-fieldset-margin.md`. Reaches `ebayui-core` (`<div key="menu">`) and `ebayui-core-react` (`EbayFilterMenu`, the `${baseClass}__items` element); `evo-marko` and `evo-react` have no filter-menu. React was rendered; Marko was only checked in the template, with the same `role=!isForm && "menu"` pattern.

Check: in `packages/ebayui-core-react`, render `<EbayFilterMenu variant="form" type="radio" aria-label="Color">` with two `EbayFilterMenuItem` children in a Vitest spec. `container.querySelector("form > div")` is `<div class="filter-menu-form__items" aria-label="Color">` with no `role`, and `screen.queryAllByRole("group")` and `queryAllByRole("radiogroup")` both return 0.
