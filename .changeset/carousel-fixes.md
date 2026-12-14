---
"@ebay/skin": patch
---

Fixes to the `carousel` module: paddles no longer take clicks or taps while invisible, paddle chevrons of any size point the right way in right-to-left layouts, the playback control moves to the bottom-left corner there, the fade on a continuous carousel's trailing edge is on the left there instead of over the first item, and the scrollbar, which was black at 40% opacity, now uses `--color-border-medium` so it shows in dark mode.
