---
"@evo-web/react": patch
---

Colored icons now get `width` and `height` attributes from their symbol's `viewBox` and use the `icon--{size}-colored` class instead of the square `icon--{size}`, so their width follows their aspect ratio. Colored icons change from a square box to their real width (a 24px Afterpay icon goes from 24px to 38px wide), and the `EvoVideo` play button goes from 64×32px to 64×64px, matching `@ebay/ebayui-core`.
