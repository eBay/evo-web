<h1 style='display: flex; justify-content: space-between; align-items: center;'>
    <span>
        evo-carousel
    </span>
    <span style='font-weight: normal; font-size: medium; margin-bottom: -15px;'>
        DS v1.1.0
    </span>
</h1>

A horizontally scrolling list of items with previous and next controls. Continuous by default, where each item sizes itself, or discrete with `itemsPerSlide`, where a set number fill the view. For a carousel that advances on a timer, use `evo-carousel-autoplay`.

## Examples and Documentation

- [Storybook](https://ebay.github.io/evo-web/ebayui-core/?path=/story/navigation-disclosure-evo-carousel)
- [Storybook Docs](https://ebay.github.io/evo-web/ebayui-core/?path=/docs/navigation-disclosure-evo-carousel)
- [Code Examples](https://github.com/eBay/evo-web/tree/main/packages/evo-marko/src/tags/evo-carousel/examples)

## Items out of view

Items not wholly in view, peeks included, are `inert` until they scroll into view: out of the tab order, hidden from assistive technology, and not clickable. The carousel never changes `tabindex`, so set `tabindex="-1"` yourself on anything that should stay out of the tab order when in view (where `ebay-carousel` took `data-carousel-tabindex`).

## Reduced motion

Presses jump rather than scroll for users who prefer reduced motion.
