---
source: observed-failure
disposition: open
---

# Find what invokes a config file before claiming the build applies it

While reviewing an icon fix I told the user that a build step removes SVG dimensions because a config file in the scripts folder lists that plugin. Asked where the rule came from, I searched for the config's callers and found none: a different script does the removal. The earlier explanation and a related risk I had raised both rested on a file nothing loads, and both had to be retracted.

Disposition: open, Arthur Khachatryan, raised 2026-12-22. Candidate: decline as covered by general verification guidance, or add a line requiring a caller to be found before citing a config as active.
