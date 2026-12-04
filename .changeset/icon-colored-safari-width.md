---
"@ebay/ebayui-core": patch
"@evo-web/marko": patch
"@ebay/ui-core-react": patch
"@evo-web/react": patch
---

Fix colored icons to follow their aspect ratio, as Skin documents for `icon--{size}-colored`. Colored icons now get `width` and `height` attributes from their symbol's `viewBox`, so they render at their real width in every browser. Previously they were 0px wide in Safari and a 300px box in Chrome. In `@evo-web/react`, colored icons now use the `icon--{size}-colored` class instead of the square `icon--{size}`. A `width` or `height` passed to the icon still takes precedence.
