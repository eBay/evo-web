---
"@ebay/ebayui-core": minor
"@ebay/ui-core-react": minor
"@ebay/skin": minor
---

fix(filter-menu): form variants to use native control semantics

In `variant="form"`, items are labelled native radio or checkbox controls without `menuitemradio`, `menuitemcheckbox`, `aria-checked` or `aria-disabled` on the label, and the native input receives `name`, `value` and `disabled`. Items accept a `name` (a name shared by all items is generated when omitted). The `ebay-filter-menu-button` trigger no longer sets `aria-haspopup` in form mode and keeps `aria-expanded`. ARIA menu mode is unchanged.

A standalone form-variant `ebay-filter-menu` now renders the `filter-menu-form`, `filter-menu-form__items`, `filter-menu-form__item`, `filter-menu-form__text` and `filter-menu-form__footer` classes instead of the `filter-menu` ones, because the `filter-menu__item` styles require a `menuitem` role. Pressing Enter on a form-mode item in React no longer toggles it, matching Marko: Space toggles the native control and Enter submits the form. Skin also greys out items that wrap a disabled native control.
