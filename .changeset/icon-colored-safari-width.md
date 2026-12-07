---
"@ebay/ebayui-core": minor
"@evo-web/marko": minor
"@ebay/ui-core-react": minor
---

Colored icons now get `width` and `height` attributes from their symbol's `viewBox`, so their width follows their aspect ratio, as Skin documents for `icon--{size}-colored`. Previously they rendered 0px wide in Safari; in Chrome the icon looked right but sat in a 300px-wide box, which now shrinks to the icon's real width.
