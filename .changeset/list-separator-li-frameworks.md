---
"@ebay/ebayui-core": patch
"@evo-web/marko": patch
"@ebay/ui-core-react": patch
---

list: render the separator as `<li><hr></li>` instead of a bare `hr` inside the `ul`, which was invalid HTML and failed the axe `list` rule.
