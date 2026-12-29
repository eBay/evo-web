---
"@evo-web/react": patch
---

Floating labels move into fields: wrap an `EvoLabel` and its control in the new `EvoFloatingLabel`, which uses Skin's CSS so the label is in place before any JavaScript runs. `EvoInput` works inside it and keeps its own `floatingLabel` for now.
