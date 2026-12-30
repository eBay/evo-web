---
type: cleanup
impact: med
effort: med
site: packages/evo-react/src/input/input.tsx › EvoInput
---

# Move `EvoInput`'s floating label to `EvoFloatingLabel`

`EvoInput` is the last caller of `useFloatingLabel()` (`packages/evo-react/src/utils/use-floating-label.tsx`), which sets Skin's deprecated JavaScript-toggled label classes; those are removed in the next Skin major. `EvoDateInput` and `EvoDateRangeInput` still pass `floatingLabel` to it, so this waits for the React date field to replace them. Then drop `floatingLabel` and `floatingLabelStatic` from `EvoInput` (and `number-input/types.ts`), delete the hook, and remove the unused `makeup-floating-label` dependency, as evo-marko's `evo-input` did.

Check: `git grep -n "useFloatingLabel\b\|makeup-floating-label" -- packages/evo-react` returns nothing.
