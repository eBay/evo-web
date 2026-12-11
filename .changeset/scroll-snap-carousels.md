---
"@ebay/skin": minor
"@evo-web/marko": minor
---

Add `evo-carousel` and `evo-autoplay-carousel`, carousels built on native scrolling and CSS scroll snapping with `ebay-carousel`'s Skin styles. `evo-carousel` covers the continuous and discrete (`itemsPerSlide`) variants; `evo-autoplay-carousel` is the rotator, which keeps `ebay-carousel`'s look and pace, can be swiped, and goes round from the last slide to the first without cloning items. Snapping and scrolling by hand are the browser's own; paddle presses are animated by the component, so that pressing again mid-move keeps its speed instead of restarting. Items not wholly in view are `inert`, which hides them from assistive technology and the tab order; unlike `ebay-carousel`, peeks can't be clicked, and `data-carousel-tabindex` gives way to a plain `tabindex`.

Skin's `carousel` module gains additive classes for it: `carousel__list--snap` (every item is a mandatory snap point, spaced by `--carousel-gap`, with no smooth scrolling under reduced motion, and native scrolling even under `carousel__autoplay`) and `carousel__list--slides` (sized by `--carousel-items-in-view`). Text in `carousel__list--snap` items wraps normally instead of inheriting the container's `white-space: nowrap`.
