---
"@ebay/ebayui-core": patch
"@evo-web/marko": patch
"@ebay/ui-core-react": patch
"@evo-web/react": patch
---

Colored icons now get `width` and `height` attributes from their symbol's `viewBox`, so their width follows their aspect ratio, as Skin documents for `icon--{size}-colored`. Previously they rendered 0px wide in Safari; in Chrome the icon looked right but sat in a 300px-wide box, which now shrinks to the icon's real width.

In `@evo-web/react`, colored icons also use the `icon--{size}-colored` class instead of the square `icon--{size}`, so they change from a square box to their real width (a 24px Afterpay icon goes from 24px to 38px wide), and the `EvoVideo` play button goes from 64×32px to 64×64px, matching `@ebay/ebayui-core`.
