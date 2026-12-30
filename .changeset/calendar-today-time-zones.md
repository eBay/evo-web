---
"@evo-web/marko": patch
---

Calendars mark the user's today, in their own time zone: `evo-calendar` read today in UTC, so it was a day off in the evening in the Americas and in the morning in Asia. A server-rendered calendar now also switches to the user's today, and its month, once it loads in a browser in a different time zone.
