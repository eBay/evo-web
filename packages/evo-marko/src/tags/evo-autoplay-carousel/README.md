<h1 style='display: flex; justify-content: space-between; align-items: center;'>
    <span>
        evo-autoplay-carousel
    </span>
    <span style='font-weight: normal; font-size: medium; margin-bottom: -15px;'>
        DS v1.1.0
    </span>
</h1>

Slides that advance on a timer, with previous, next and playback controls. It goes round from the last slide to the first, holds still while hovered or focused from the keyboard, and can be swiped. For a carousel that moves only when asked, use `evo-carousel`.

## Examples and Documentation

- [Storybook](https://ebay.github.io/evo-web/ebayui-core/?path=/story/navigation-disclosure-evo-autoplay-carousel)
- [Storybook Docs](https://ebay.github.io/evo-web/ebayui-core/?path=/docs/navigation-disclosure-evo-autoplay-carousel)
- [Code Examples](https://github.com/eBay/evo-web/tree/main/packages/evo-marko/src/tags/evo-autoplay-carousel/examples)

## Items out of view

Items not wholly in view, peeks included, are `inert` until they scroll into view: out of the tab order, hidden from assistive technology, and not clickable. The carousel never changes `tabindex`, so set `tabindex="-1"` yourself on anything that should stay out of the tab order when in view (where `ebay-carousel` took `data-carousel-tabindex`).

## Reduced motion

Presses jump rather than scroll, and the carousel starts paused, for users who prefer reduced motion.
