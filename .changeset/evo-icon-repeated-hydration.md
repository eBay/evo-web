---
"@evo-web/react": patch
---

`EvoIcon`: repeated icons inside `<EvoIconProvider>` no longer cause a hydration mismatch. Each icon now renders a `<defs>` element on the server and the client. Only the first use of an icon puts its symbol inside it, so the server HTML still contains each symbol once.
