---
"@evo-web/marko": minor
---

**Breaking:** reshape the `evo-button` inputs so every combination is valid, using the names from the shared button contract.

- `priority` is renamed `emphasis`. `borderless` becomes `emphasis="borderless"`, and `"none"` is removed.
- `variant="form"` moves to the new `evo-form-button` tag: a button that shows a value and always ends in a chevron, with an optional `borderless` look.
- `variant="destructive"` becomes `destructive`, which combines with any emphasis.
- `bodyState` is removed. Setting `a11yPendingText` shows the pending spinner (there is no `"loading"` default any more). `bodyState="expand"` becomes `evo-form-button`, and `reset` is dropped.
- The `transparent` boolean, `fixedHeight` and `onEscape` are removed; use `onKeyDown` to handle Escape.
- While pending or `partiallyDisabled`, the button ignores clicks, so it neither fires `onClick` nor submits or navigates.
- `size="small" truncate` now applies both the small size and truncation (it previously applied neither).
- The `validSizes` and `validSplit` exports are removed; `size` and `split` are no longer checked at runtime.

`evo-icon-button` follows suit: `priority` is renamed `emphasis`, `transparent` becomes `emphasis="borderless"`, `"none"` is removed (leave `emphasis` unset instead), and so is `onEscape`. `evo-icon-button` also ignores clicks while `partiallyDisabled`. `evo-menu-button` and `evo-fake-menu-button` pass each variant the inputs of the tag it renders: `priority` is renamed `emphasis` (without `"none"` and `"delete"`) and now also reaches the `icon` variant, `transparent` becomes `emphasis="borderless"`, and `borderless` now only applies to the `form` variant, which renders `evo-form-button` (use `emphasis="borderless"` on the `button` variant). They also drop `noToggleIcon`: every variant except `icon` shows the chevron. `evo-listbox-button` drops `split`. A partially disabled `evo-menu-button` no longer opens.

New `evo-link-button` tag: a `<button>` that looks like a link, replacing `ebay-fake-link`. It drops `variant="standalone"`, which had no effect on a button, and `onEscape`.
