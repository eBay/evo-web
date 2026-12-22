---
"@ebay/skin": patch
"@ebay/ebayui-core": patch
"@evo-web/marko": patch
"@ebay/ui-core-react": patch
"@evo-web/react": patch
---

The white Affirm payment icons (`affirm-white-12-colored`, `-18-colored`, `-24-colored`, `-32-colored`) show their dark outline again. Their background rectangle now sets `stroke-width="1"`, so it no longer inherits the `stroke-width: 0` that `svg.icon` sets.
