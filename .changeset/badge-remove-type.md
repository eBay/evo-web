---
"@evo-web/marko": patch
"@evo-web/react": patch
---

Remove the internal `type` input from `evo-badge`/`EvoBadge` (and the `BadgeType` export from `@evo-web/react/badge`). The badge now accepts `role`, defaulting to `"img"`; pass `null` to render it without a role.
