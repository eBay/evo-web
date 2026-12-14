---
type: cleanup
impact: low
effort: low
site: packages/evo-marko/src/tags/evo-accordion/index.marko › <evo-accordion>
---

# Stop adding the unused accordion--animated class

Skin no longer has any `accordion--animated` selector: the accordion chevron bounce is a transition that never runs on first render, so no class needs to gate it. All four framework accordions still track an `interacted` state only to add the class: `evo-marko` `<evo-accordion>`, `ebayui-core` `<ebay-accordion>`, `evo-react` `EvoAccordion` (its browser test asserts the class) and `ebayui-core-react` `EbayAccordion`. Remove the class and the state, and update the evo-react test. Checked in all four packages.

Check: `git grep -n "accordion--animated" -- packages/skin` returns nothing, while `git grep -n "accordion--animated" -- packages` lists the four framework accordions.
