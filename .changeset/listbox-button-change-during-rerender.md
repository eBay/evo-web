---
"@ebay/ebayui-core": patch
---

fix(listbox): emit `change` from the selection handler after flushing the update, so `ebay-listbox-button` no longer throws on an undefined expander or loses the selection when it rerenders at the same time
