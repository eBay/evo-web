---
"@evo-web/react": patch
---

Floating labels move into fields: wrap an `EvoLabel` and its control in the new `EvoFloatingLabel`, which uses Skin's CSS so the label is in place before any JavaScript runs. `EvoTextarea`, `EvoSelect` and `EvoCombobox` remove `floatingLabel`, and `EvoTextarea` removes `floatingLabelStatic` (use `<EvoFloatingLabel static>`) and `opaqueLabel` (a label over a textarea is opaque without it). `EvoInput` keeps its own `floatingLabel` for now, and also works inside `EvoFloatingLabel`.
