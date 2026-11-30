---
"@ebay/skin": patch
---

list: support wrapping the separator in an `li` (`<li><hr></li>`) so the list markup is valid HTML. The `hr` no longer picks up the item row styles, and an `ol` no longer counts or numbers the separator item. A bare `hr` directly inside the `ul` is still styled but deprecated.
