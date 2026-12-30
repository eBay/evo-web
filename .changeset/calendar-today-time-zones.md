---
"@evo-web/marko": patch
"@evo-web/react": patch
"@ebay/ui-core-react": patch
"@ebay/ebayui-core": patch
---

Calendars mark the user's today, in their own time zone: `evo-calendar`, `EvoCalendar`, `EvoDateInput` and `EbayCalendar` read today in UTC, so it was a day off in the evening in the Americas and in the morning in Asia. A server-rendered calendar now also switches to the user's today, and its month, once it loads in a browser in a different time zone, without a React hydration mismatch.

`toLocalISO` in `@ebay/ebayui-core` and `@ebay/ui-core-react` no longer depends on the `en-CA` locale formatting dates as YYYY-MM-DD.
