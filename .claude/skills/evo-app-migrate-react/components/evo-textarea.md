# ebay-textbox → evo-textarea

Use `EvoTextarea` when an `EbayTextbox` has `multiline`.

```tsx
import { EvoFloatingLabel, EvoLabel } from "@evo-web/react/field";
import { EvoTextarea } from "@evo-web/react/textarea";

<EvoFloatingLabel>
  <EvoLabel htmlFor="description">Description</EvoLabel>
  <EvoTextarea id="description" />
</EvoFloatingLabel>;
```

Apply the event, ref and size changes documented in [evo-input.md](evo-input.md), and replace `floatingLabel` with `EvoFloatingLabel` from `@evo-web/react/field`; `floatingLabelStatic` becomes `<EvoFloatingLabel static>` and `opaqueLabel` is no longer needed. Prefix and postfix decorations are not supported by `EvoTextarea`, matching evo-marko.
