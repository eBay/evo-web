---
type: bug
impact: low
effort: low
site: src/routes/_index/components/selection-chip/+page.component-browser.js › onMount
---

# Make the Selection Chip and Filter Chip docs demos toggle, or remove their dead browser files

`selection-chip/+page.component-browser.js` and `filter-chip/+page.component-browser.js` add the `--animated` class and toggle `aria-pressed` on click, but neither runs on the docs site: the chips never get the class and clicking them leaves `aria-pressed="false"`. Both files also sit beside `+page.marko` (the Overview page), while the chip demos are on the CSS page. Either move the behavior to the docs-site script `src/routes/_index/main.js`, which does run on every page, or delete the two files. Docs site only; the `skeleton` and `number-input` browser files were not checked.

Check: open `/components/filter-chip/css` (or `/components/selection-chip/css` once it exists) on the deployed site, click a button chip, and read `aria-pressed` and its class list; neither changes.
