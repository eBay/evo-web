# eBayUI-Core Changelog

## 16.23.1

### Patch Changes

- [#1221](https://github.com/eBay/evo-web/pull/1221) [`e6c2d7e`](https://github.com/eBay/evo-web/commit/e6c2d7e389519618614096cfe37ad776c731c374) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Calendars mark the user's today, in their own time zone: `evo-calendar`, `EvoCalendar`, `EvoDateInput` and `EbayCalendar` read today in UTC, so it was a day off in the evening in the Americas and in the morning in Asia. A server-rendered calendar now also switches to the user's today, and its month, once it loads in a browser in a different time zone, without a React hydration mismatch.
  
  `toLocalISO` in `@ebay/ebayui-core` and `@ebay/ui-core-react` no longer depends on the `en-CA` locale formatting dates as YYYY-MM-DD.

- [#1213](https://github.com/eBay/evo-web/pull/1213) [`56605d3`](https://github.com/eBay/evo-web/commit/56605d3514c03a6d4517590824650f95fe2c700c) Thanks [@LuLaValva](https://github.com/LuLaValva)! - `ebay-textbox` with `floatingLabelStatic` adds `floating-label__label--static` to its label, so Skin's CSS floating label doesn't move it inline over a placeholder.

- [#1215](https://github.com/eBay/evo-web/pull/1215) [`c165456`](https://github.com/eBay/evo-web/commit/c1654569df884fa7b8943d536b94197b9d663a4d) Thanks [@LuLaValva](https://github.com/LuLaValva)! - A floating label wraps a combobox the same way it wraps a textbox or select. A combobox with the `floating-label` class on itself is deprecated and still works until the next major version. The deprecated `floating-label__label--inline` now sits at the large offset inside a large control without needing `floating-label--large`.
  
  `ebay-textbox`, `ebay-select` and `ebay-combobox` in `@ebay/ebayui-core`, and `EbayTextbox`, `EbaySelect` and `EbayCombobox` in `@ebay/ui-core-react`, leave their floating labels to Skin's CSS and no longer depend on `makeup-floating-label`. A control with a floating label and no `placeholder` gets `" "`, so its label is in place before any JavaScript runs, and a select's empty option with text now shows that text under a floating label. Their comboboxes are now wrapped in the floating label like the textbox and select. `EbaySelect` sets `aria-invalid` on the select when `invalid` is set. `opaqueLabel` and `opaque-label` are deprecated, as a label over a textarea is opaque without them, and so are `onFloatingLabelInit` and `on-floating-label-init`, as floating labels no longer initialize; they still fire on mount and update. Both packages now need `@ebay/skin` 19.42.0 or later, which has the CSS they rely on.
  
  `@evo-web/marko` drops its unused `makeup-floating-label` dependency.

- [#1211](https://github.com/eBay/evo-web/pull/1211) [`3f9c8ef`](https://github.com/eBay/evo-web/commit/3f9c8efd5bd57b4dc66bf61927dfc52da6d4105f) Thanks [@LuLaValva](https://github.com/LuLaValva)! - fix(listbox): emit `change` from the selection handler after flushing the update, so `ebay-listbox-button` no longer throws on an undefined expander or loses the selection when it rerenders at the same time

## 16.23.0

### Minor Changes

- [#1161](https://github.com/eBay/evo-web/pull/1161) [`0d280ed`](https://github.com/eBay/evo-web/commit/0d280edb1a4a15389c5fa59ec49f2d03ed5895c0) Thanks [@LuLaValva](https://github.com/LuLaValva)! - `ebay-icon` no longer hydrates. Only a small internal component hydrates, once for each icon name on the page, to move that icon's symbol into the hidden sprite. The icon tags' `Input` type moves from `component-browser` to `index.marko`. Flags no longer render their clip path a second time from a separate `def` file; it is already inside each flag's symbol.
  
  Deprecated: the `rendered_ebay_icon_<name>` key `ebay-icon` sets on `$global` is internal and will be removed in the next major. Apps that read it to render a bare `<svg><use>` instead of an icon tag should render the icon tag, which no longer hydrates after its first use.

### Patch Changes

- [#1204](https://github.com/eBay/evo-web/pull/1204) [`4b4d0ee`](https://github.com/eBay/evo-web/commit/4b4d0ee055e3508e9dcb14aaaa299d0b24c09c39) Thanks [@ArtBlue](https://github.com/ArtBlue)! - The white Affirm payment icons (`affirm-white-12-colored`, `-18-colored`, `-24-colored`, `-32-colored`) show their dark outline again. Their background rectangle now sets `stroke-width="1"`, so it no longer inherits the `stroke-width: 0` that `svg.icon` sets.

- [#1199](https://github.com/eBay/evo-web/pull/1199) [`c7869ec`](https://github.com/eBay/evo-web/commit/c7869ec5bb582b9c7dc2c2aa8aadde82d1fc81ba) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Render the inline notice's main element as a `div` instead of a `span`, so the paragraphs it holds are valid HTML. Skin's styles are unchanged.

- [#1206](https://github.com/eBay/evo-web/pull/1206) [`99644a7`](https://github.com/eBay/evo-web/commit/99644a7987fae238907bfc8b9d224f143abf1a25) Thanks [@ArtBlue](https://github.com/ArtBlue)! - fix(table): give the Condition select in the table actions example an accessible name

## 16.22.0

### Minor Changes

- [#1181](https://github.com/eBay/evo-web/pull/1181) [`87261ff`](https://github.com/eBay/evo-web/commit/87261ffc276cd88965c553bfb431c02b4c0d2674) Thanks [@patrickufer](https://github.com/patrickufer)! - Add a `shift-padding` option to `ebay-tourtip` for setting the minimum distance from the clipping boundary when shifting is enabled.

### Patch Changes

- [#1175](https://github.com/eBay/evo-web/pull/1175) [`0b8748d`](https://github.com/eBay/evo-web/commit/0b8748d80661a9554fab19aaae0bc60d0f49331c) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Colored icons now get `width` and `height` attributes from their symbol's `viewBox`, so their width follows their aspect ratio, as Skin documents for `icon--{size}-colored`. Previously they rendered 0px wide in Safari; in Chrome the icon looked right but sat in a 300px-wide box, which now shrinks to the icon's real width.
  
  In `@evo-web/react`, colored icons also use the `icon--{size}-colored` class instead of the square `icon--{size}`, so they change from a square box to their real width (a 24px Afterpay icon goes from 24px to 38px wide), and the `EvoVideo` play button goes from 64×32px to 64×64px, matching `@ebay/ebayui-core`.

## 16.21.0

### Minor Changes

- [#1150](https://github.com/eBay/evo-web/pull/1150) [`1126475`](https://github.com/eBay/evo-web/commit/11264751c561dfd6d2fbfcec15f0a6e929e46df2) Thanks [@LuLaValva](https://github.com/LuLaValva)! - number-input: render `<input type="text" inputmode="numeric" role="spinbutton">` with `aria-valuenow`/`aria-valuemin`/`aria-valuemax` instead of `type="number"` with `min`/`max`, so typed characters that aren't part of a whole number (such as a trailing period) are dropped. ArrowUp/ArrowDown still step the value. The input's DOM `value` is unchanged, but code that selects `input[type="number"]` or relies on native `min`/`max` validation needs updating.

- [#1118](https://github.com/eBay/evo-web/pull/1118) [`72c0e06`](https://github.com/eBay/evo-web/commit/72c0e069c903189032df6b59cf774d353bc09da8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Each component's types ship as `index.d.marko.ts` beside its template, in place of `index.d.marko`. A project type checking against them needs `@marko/language-tools` 2.9 or later (`@marko/type-check` 3.3 or later, or a current Marko VS Code extension); `@evo-web/marko`'s generic components (eg `evo-listbox-button`) also need marko 6.5 or later. The `marko` peer range rises to `^5.43.0` for `@ebay/ebayui-core` and `^5.43.0 || ^6.5.0` for `@evo-web/marko`, the first versions whose types these declarations name.

### Patch Changes

- [#1139](https://github.com/eBay/evo-web/pull/1139) [`4cf3f23`](https://github.com/eBay/evo-web/commit/4cf3f234002b1538a16ce34d7d5bb312072a3b79) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix `@html-attributes` typo in the ebay-filter-menu and ebay-filter-menu-button tag definitions.

- [#1163](https://github.com/eBay/evo-web/pull/1163) [`8504dfd`](https://github.com/eBay/evo-web/commit/8504dfd9eed90eb8ed052af330d3dbc421bacc08) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - list: render the separator as `<li><hr></li>` instead of a bare `hr` inside the `ul`, which was invalid HTML and failed the axe `list` rule.

- [#1118](https://github.com/eBay/evo-web/pull/1118) [`72c0e06`](https://github.com/eBay/evo-web/commit/72c0e069c903189032df6b59cf774d353bc09da8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - fix(ebay-menu-button): type `@item` as the `ebay-menu` item it is passed to, so `badgeAriaLabel` is accepted.
  
  fix(ebay-combobox): type `@option` with the HTML attributes it renders on the option (eg `data-*`), except `role`, `tabindex` and `aria-selected`, which the combobox sets.
  
  fix(ebay-list): type `@item` with button and link attributes (eg `href` with `as="a"`), which it renders on its element.
  
  fix(ebay-filter-menu,ebay-filter-menu-button): type `footer` as the `<@footer>` attribute tag it is written as.
  
  fix(ebay-icon,ebay-checkbox,ebay-radio,ebay-tri-state-checkbox,ebay-spark-line): stop rendering obsolete SVG attributes: `focusable="false"` on icons (only Internet Explorer and legacy Edge read it, and neither is supported) and `version="1.1"` on the spark line (removed in SVG 2).

## 16.20.0

### Minor Changes

- [#1128](https://github.com/eBay/evo-web/pull/1128) [`c3f892b`](https://github.com/eBay/evo-web/commit/c3f892b4880a1d969708f8d3781d54e143a0e298) Thanks [@saiponnada](https://github.com/saiponnada)! - feat(icons): Add `hanger-20`, `rim-20`, and `trading-card-20` icons. Update `trading-card-16` artwork.

- [#1110](https://github.com/eBay/evo-web/pull/1110) [`9fb3ee9`](https://github.com/eBay/evo-web/commit/9fb3ee9aa93b5681bada28e3a9a2fdf527d61e03) Thanks [@petter](https://github.com/petter)! - feat(tooltip,infotip,tourtip): add a `strategy` input (`"absolute"` default, or `"fixed"`). Use `"fixed"` when a scrolling or `overflow: hidden` ancestor clips the overlay.

### Patch Changes

- [#1086](https://github.com/eBay/evo-web/pull/1086) [`d6743e9`](https://github.com/eBay/evo-web/commit/d6743e91cfd55d330ad00b1c5805ebcc2ae417f5) Thanks [@saiponnada](https://github.com/saiponnada)! - Align embedded badge accessibility across Marko and React, including decorative icon-button badges and labelled menu badges.

- [#1102](https://github.com/eBay/evo-web/pull/1102) [`5af1b77`](https://github.com/eBay/evo-web/commit/5af1b7785836d70c4bf47c3f77c243d35060282d) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(breadcrumbs): use `aria-current="page"` for the current breadcrumb
  
  The last breadcrumb now exposes `aria-current="page"` instead of
  `aria-current="location"`.

- [#1126](https://github.com/eBay/evo-web/pull/1126) [`0325f7b`](https://github.com/eBay/evo-web/commit/0325f7bce3ca39c789d01cff63800d8b2963e7a4) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Mirror the calendar in RTL: flip the navigation chevrons and the range start/end fills, and make ArrowLeft/ArrowRight move by visual direction.

- [#1096](https://github.com/eBay/evo-web/pull/1096) [`5de4bae`](https://github.com/eBay/evo-web/commit/5de4baefa243cf40ebf4c3089a7186c0ab9faa5e) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - fix(carousel): avoid forced reflows by measuring with ResizeObserver

- [#1113](https://github.com/eBay/evo-web/pull/1113) [`abcc70a`](https://github.com/eBay/evo-web/commit/abcc70a219b5402efc82f5896cdd8e4fdada2ca1) Thanks [@LuLaValva](https://github.com/LuLaValva)! - feat(ebay-tooltip,ebay-infotip,ebay-tourtip): add a `strategy` prop to the ebayui-core-react tips (`"absolute"` default, or `"fixed"`). Use `"fixed"` when a scrolling or `overflow: hidden` ancestor clips the overlay.
  
  feat(evo-tooltip,evo-infotip,evo-tourtip): add a `detachPopover` option to the evo-marko and evo-react tips. Use it when a scrolling or `overflow: hidden` ancestor clips the overlay.
  
  BREAKING: in evo-marko and evo-react, `strategy` is replaced by `detachPopover` on listbox-button, menu-button, fake-menu-button, combobox, date-input and date-range-input. Replace `strategy="fixed"` with `detachPopover`, and remove `strategy="absolute"`. evo-react's `ComboboxStrategy` type is removed.
  
  fix(ebay-listbox-button,ebay-menu-button,ebay-fake-menu-button,ebay-combobox,ebay-date-textbox): set the overlay's position from a passed `strategy`, so it matches what floating-ui computes.
  
  fix(ebay-tooltip,ebay-infotip,ebay-tourtip): declare `strategy` in `marko-tag.json`.
  
  fix(evo-listbox-button,evo-menu-button,evo-fake-menu-button,evo-date-input,evo-date-range-input): position the overlay against its container by default, matching the overlay's CSS.

- [#1111](https://github.com/eBay/evo-web/pull/1111) [`9febb02`](https://github.com/eBay/evo-web/commit/9febb02962b95a2af37f280170d48c36674797f5) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(tooltip): stop setting `aria-expanded` on the tooltip host

## 16.19.2

### Patch Changes

- [#1076](https://github.com/eBay/evo-web/pull/1076) [`3690578`](https://github.com/eBay/evo-web/commit/36905785fec740849b8a9a68d03324a66fef23ca) Thanks [@sebxt](https://github.com/sebxt)! - fix(date-textbox,date-input): reject typed days that do not exist in the month, such as 02/30/2024

## 16.19.1

### Patch Changes

- [#1073](https://github.com/eBay/evo-web/pull/1073) [`fc596bc`](https://github.com/eBay/evo-web/commit/fc596bc468edaebc84bc77c03dfcbc7d85b6fd33) Thanks [@LuLaValva](https://github.com/LuLaValva)! - fix(ebay-layout-grid): spread item attributes onto `<li>`

## 16.19.0

### Minor Changes

- [#1068](https://github.com/eBay/evo-web/pull/1068) [`3b01868`](https://github.com/eBay/evo-web/commit/3b0186855bc9da7d38ca96f2b13fb20d7894180b) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add `bar-chart-20`, `clock-20`, `condition-guarantee-16`, `condition-guarantee-24`, `discount-20`, `hand-swipe-24`, `inspect-20`, `live-raids-16`, `live-raids-24`, `megaphone-20`, `note-20`, `store-20`, `switch-camera-16`, `trophy-12`, and `wallet-20` icons. Update `store-24` and `store-filled-24` artwork.

## 16.18.0

### Minor Changes

- [#974](https://github.com/eBay/evo-web/pull/974) [`a1a62f3`](https://github.com/eBay/evo-web/commit/a1a62f352e2f676182692f9e55ad90ebdd1650e5) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(accordion): wrap each header label in a configurable heading

- [#1032](https://github.com/eBay/evo-web/pull/1032) [`184d67b`](https://github.com/eBay/evo-web/commit/184d67bc7703aa39b9c1a4ff2cb8066daf8d9366) Thanks [@ArtBlue](https://github.com/ArtBlue)! - feat(notice): add warning variant to page notice, section notice, and inline notice

### Patch Changes

- [#975](https://github.com/eBay/evo-web/pull/975) [`897bc6d`](https://github.com/eBay/evo-web/commit/897bc6d045be5c4fea4414c28ebe74ddd859c2f8) Thanks [@LuLaValva](https://github.com/LuLaValva)! - fix(ebay-calendar): keep the view on the current month when `disableAfter` is the first of the month

- [#974](https://github.com/eBay/evo-web/pull/974) [`a1a62f3`](https://github.com/eBay/evo-web/commit/a1a62f352e2f676182692f9e55ad90ebdd1650e5) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(calendar): clarify previous and next month navigation labels

- [#973](https://github.com/eBay/evo-web/pull/973) [`948d6b8`](https://github.com/eBay/evo-web/commit/948d6b88f9b59568f735d332378c59160137469a) Thanks [@ArtBlue](https://github.com/ArtBlue)! - fix(skin): correct readonly textbox styling to match default

## 16.17.1

### Patch Changes

- [#970](https://github.com/eBay/evo-web/pull/970) [`62b5266`](https://github.com/eBay/evo-web/commit/62b52660226eddbb06d75cba6be6b773f6bee127) Thanks [@LuLaValva](https://github.com/LuLaValva)! - restore CommonJS dist output, unintentionally switched to ESM in the toolchain update

## 16.17.0

### Minor Changes

- [#961](https://github.com/eBay/evo-web/pull/961) [`12d3548`](https://github.com/eBay/evo-web/commit/12d35488539dd00cc3c6273328e9c63ab60ea647) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Fix `confirmation-filled`, `attention-filled`, and `information-filled` icons rendering with a hardcoded color instead of `currentColor` when used outside of a notice component. The icon components no longer auto-apply an `icon--{status}-filled` color class; `inline-notice` and `section-notice` now cascade the status color onto their own icon via CSS instead (`section-notice`'s Marko component also now applies the `section-notice--{status}` root class needed for this, matching its React counterpart). `page-notice` already colored its status icon this way and is unaffected. Bare/standalone usage of these icons (outside any notice component) now correctly renders black via `currentColor`, matching Skin's own icon documentation.

## 16.16.0

### Minor Changes

- [#944](https://github.com/eBay/evo-web/pull/944) [`61fc03f`](https://github.com/eBay/evo-web/commit/61fc03f79a990e09899d11b52c7964b5d39844bd) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Deprecate `live-bag-thin-16`, `live-bag-16`, `live-bag-20`, `live-bag-24`, and `live-bag-filled-24`; use the equivalent `live-broadcast-*` icons instead. To stop live usage immediately without breaking existing consumers, the underlying artwork for these 5 icons has been swapped to match their `live-broadcast-*` counterparts — `EvoIconLiveBag16` (and its Marko/legacy equivalents) now render the broadcast icon under the existing name, with no code changes required. Consumers should still migrate to `live-broadcast-*` directly, since the deprecated names will be removed in a future major version.
  
  The 3 colored `live-bag-play-filled-*-colored` variants are untouched pending a follow-up decision (no `live-broadcast` colored equivalent currently exists).

## 16.15.0

### Minor Changes

- [#899](https://github.com/eBay/evo-web/pull/899) [`739bfb7`](https://github.com/eBay/evo-web/commit/739bfb7fa861e5645d5c92707089ff4e89b6e6a3) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Support arbitrary media content in the card, alongside images.
  
  `ebay-card` gains a generic `@media` attribute tag which, when present, renders in place of `@image`, which is now optional.
  
  **Breaking:** `evo-card` replaces `@image` with `@media`, following the same shape as `@banner` in `evo-dialog`. It renders a `div.card__media` that takes the attributes you pass it, holding your own content when the tag has any and an `<img>` built from `src` and `alt` otherwise. Rename `<@image>` to `<@media>`; templates passing only `src` and `alt` need no other change, and any other `<img>` attributes now land on the wrapping `<div>` instead.
  
  Both cards also apply the `card__hero-image` class to the image they render, so it fills the media slot. Skin defines the image sizing, hover transform, and horizontal/full-hero overrides on that class.

### Patch Changes

- [#922](https://github.com/eBay/evo-web/pull/922) [`23e5199`](https://github.com/eBay/evo-web/commit/23e5199f9dbce608eb4c219901dd114321ade315) Thanks [@LuLaValva](https://github.com/LuLaValva)! - rebuild all packages with the updated toolchain (babel 8, typescript 6, vite 8, cssnano 9, storybook 10.6). Skin's dist CSS is re-minified with the same styles — selector lists are kept in expanded form (no :is() collapsing) and :dir() selectors are preserved rather than lowered to a :lang() approximation, so attribute-based RTL styling keeps working. evo-menu-button narrows its focus target with an instanceof check (behavior unchanged), and the @internal shim packages in ebayui-core expose their type declarations through their exports maps

## 16.14.0

### Minor Changes

- [#912](https://github.com/eBay/evo-web/pull/912) [`2f81318`](https://github.com/eBay/evo-web/commit/2f813186210bf27fdb4ce188d46c060dc7c10854) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Add `affirm-black` and `affirm-white` colored icons (12, 18, 24, 32).

## 16.13.0

### Minor Changes

- [#893](https://github.com/eBay/evo-web/pull/893) [`895e90a`](https://github.com/eBay/evo-web/commit/895e90aea0b1b6b4c077aea391d1b3d4bf94e08e) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add a `strategy` input to date textbox components to control calendar popover positioning (`absolute` or `fixed`).

## 16.12.0

### Minor Changes

- [#793](https://github.com/eBay/evo-web/pull/793) [`497f472`](https://github.com/eBay/evo-web/commit/497f472d98df55d173dc0e5273c55215ddc3cd11) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Add `information-12`, `adjust-price-down-16`, `adjust-price-down-24`, `adjust-price-up-16`, and `adjust-price-up-24` icons.

## 16.11.2

### Patch Changes

- [#757](https://github.com/eBay/evo-web/pull/757) [`3c02952`](https://github.com/eBay/evo-web/commit/3c02952c4ff2923284dddc791c2f2abc43727a33) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - fix(ebay-pagination): disabled prev/next links no longer navigate when clicked

  When a `previous` or `next` pagination item has an `href` (link variant) and is marked `disabled`, the rendered `<a>` element no longer includes the `href` attribute. The click handlers also now call `event.preventDefault()` when `aria-disabled` is set, providing defense-in-depth against navigation in both the Marko and React implementations.

## 16.11.1

### Patch Changes

- [#750](https://github.com/eBay/evo-web/pull/750) [`71cd7fb`](https://github.com/eBay/evo-web/commit/71cd7fbf04122bd0ad104a29ce933c6eb3ac7201) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix a11y issues with shaka player

- [#716](https://github.com/eBay/evo-web/pull/716) [`ab100fd`](https://github.com/eBay/evo-web/commit/ab100fd4c472bfcb43acc97e33f0eed5a767b976) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Fix ebay-filter-menu-button incorrectly rendering aria-pressed on the button element when menu items are selected. Replace aria-pressed with a CSS class (filter-menu-button\_\_button--active) for the selected state visual styling.

- [#753](https://github.com/eBay/evo-web/pull/753) [`d544e59`](https://github.com/eBay/evo-web/commit/d544e5924248f1875d226fc4c2f03bef07c8039d) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Icon updates

## 16.11.0

### Minor Changes

- [#739](https://github.com/eBay/evo-web/pull/739) [`3b4dc34`](https://github.com/eBay/evo-web/commit/3b4dc340aec8f16ba58194d2a9410ae8fa1a7c20) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Icon updates

## 16.10.0

### Minor Changes

- [#741](https://github.com/eBay/evo-web/pull/741) [`6ba7513`](https://github.com/eBay/evo-web/commit/6ba7513fd71d60c25d27f953bd190b7d20b1b79a) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add `renderTooltipOutside` to bar, area, and donut charts so tooltips can render inside modal containers when needed.

## 16.9.2

### Patch Changes

- [#738](https://github.com/eBay/evo-web/pull/738) [`37ede5f`](https://github.com/eBay/evo-web/commit/37ede5f1407d0200dd334aae5c8c7a93a27f2a30) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(date-textbox): return focus to icon btn

## 16.9.1

### Patch Changes

- [#731](https://github.com/eBay/evo-web/pull/731) [`6eaac27`](https://github.com/eBay/evo-web/commit/6eaac270b0557a5b1d71c8dfde021d8b77e24b17) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix a11y semantics for cc selection in video

## 16.9.0

### Minor Changes

- [#718](https://github.com/eBay/evo-web/pull/718) [`57d9fa1`](https://github.com/eBay/evo-web/commit/57d9fa102dff67c4dbd86950f60f2653a4ea2dc2) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Add new icons: bank-of-america, capital-one, chase, citi, td, usaa, wells-fargo (colored, 32/24/18/12), pay-by-bank-be/de/fr/uk (colored, 24), ship-and-safety (24/16), tire (24/16), gift (20), ai-mobile (24/20/16), ai-summary (24/20/16), fast-forward (16), rewind (16), battery-waste (48), markdown (24/20/16), stop (24/20/16), skull (24/16/12), reply-chat (24/16/12), link (20/16), pin (12), pin-filled (12), home (20/16), locker (64/24/16), bids (12), promotion (12), selling (12), wire-transfer (24/16).

  Update existing icons: ship-and-local (16), link (24), markdown (24/16).

  Closes #717 (sub-issues #543, #599, #680).

- [#714](https://github.com/eBay/evo-web/pull/714) [`ce92606`](https://github.com/eBay/evo-web/commit/ce92606c2dfb59285de8bbb9c99c832d35505ebb) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Deprecate `the-ebay-vault-24`, `the-ebay-vault-16`, `psa-16`, `psa-16-colored`, `psa-vault-16`, `psa-vault-16-colored`, `live-eye-16`, `live-eye-24`, `ebay-live-16`, `ebay-live-24` icons in favor of their renamed replacements.

## 16.8.1

### Patch Changes

- [#713](https://github.com/eBay/evo-web/pull/713) [`d4abc52`](https://github.com/eBay/evo-web/commit/d4abc5284244de7d52273f18de094a4cd63e56fc) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Fix ebay-bar-chart stacked y-axis scaling so 3+ stacked series render against their combined totals.

## 16.8.0

### Minor Changes

- [#683](https://github.com/eBay/evo-web/pull/683) [`ce1cd0d`](https://github.com/eBay/evo-web/commit/ce1cd0dea5864ba29c0c8513e466e62cc31ee1a4) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Badge updates

### Patch Changes

- [#700](https://github.com/eBay/evo-web/pull/700) [`fc022cd`](https://github.com/eBay/evo-web/commit/fc022cd03e694e7fd6904cffc94d9bf0567d3d65) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(pagination): ability to configure heading level

## 16.7.6

### Patch Changes

- [#699](https://github.com/eBay/evo-web/pull/699) [`c6f9113`](https://github.com/eBay/evo-web/commit/c6f91132215ba3eb05d8c488210accfb271c63ba) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Fix test noise and flaky carousel scroll test.
  - `@evo-web/react`: Guard `EvoIcon`'s missing-provider `console.warn` with `process.env.NODE_ENV === 'development'` so it is silent in Vitest (`NODE_ENV=test`) without removing the warning from development builds.
  - `@ebay/ebayui-core`: Fix flaky `ebay-carousel` browser test — "when it is scrolled to the second slide" `beforeEach` was calling `waitForCarouselUpdate()` which resolved immediately from the init render's `move` event, before the 640 ms scroll debounce fired. Replaced with `vi.advanceTimersByTimeAsync(700)` to deterministically trigger the debounce and flush the resulting Marko re-render.

## 16.7.5

### Patch Changes

- [#701](https://github.com/eBay/evo-web/pull/701) [`0a805e6`](https://github.com/eBay/evo-web/commit/0a805e6ab1728d6fd6bf1ee8fffd913c4dd51be5) Thanks [@patrickufer](https://github.com/patrickufer)! - fix(ebay-video): add stopPropagation to big play button click

## 16.7.4

### Patch Changes

- [#692](https://github.com/eBay/evo-web/pull/692) [`9c0ecbb`](https://github.com/eBay/evo-web/commit/9c0ecbb4788875af8ff60156ddf04cb9469ecd89) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(ccd): changed role figure to img

## 16.7.3

### Patch Changes

- [#652](https://github.com/eBay/evo-web/pull/652) [`598652d`](https://github.com/eBay/evo-web/commit/598652d6fc1ddab572156f042ce6dd1559ee388c) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix bug with makeup-expander

## 16.7.2

### Patch Changes

- [#580](https://github.com/eBay/evo-web/pull/580) [`ef749dc`](https://github.com/eBay/evo-web/commit/ef749dc00c798c2f4d750b7c3a066768dfea809f) Thanks [@dididy](https://github.com/dididy)! - replace aria-pressed with CSS class for menu button selected state

## 16.7.1

### Patch Changes

- [#612](https://github.com/eBay/evo-web/pull/612) [`7d99b5d`](https://github.com/eBay/evo-web/commit/7d99b5dee8fdeb500e6f76a71b2c31c26a15f66c) Thanks [@patrickufer](https://github.com/patrickufer)! - fix(ebay-video): custom autoplay implementation that works in Firefox

- [#613](https://github.com/eBay/evo-web/pull/613) [`929610d`](https://github.com/eBay/evo-web/commit/929610dfe7a41d519b1dcfb7a8ccecdd45d7a0e2) Thanks [@patrickufer](https://github.com/patrickufer)! - fix(ebay-video): showUIAlways not always set correctly

## 16.7.0

### Minor Changes

- [#606](https://github.com/eBay/evo-web/pull/606) [`86c99fa`](https://github.com/eBay/evo-web/commit/86c99fa198805086c9c8377a000b0842597a51dd) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - feat(item-tile): add a11yExternalLinkText prop to EbayFilePreviewCard and EbayItemTile

  When `a11yExternalLinkText` (`a11y-external-link-text` in Marko) is provided, the anchor tag renders with `target="_blank"` and `rel="noopener noreferrer"`, and a visually-hidden `<span class="clipped">` containing the text is appended inside the anchor for screen reader accessibility.

  Also fixes TypeScript typing on `EbayItemTileDescription` so the `as` prop accepts any element type (was limited to `<p>` element props).

## 16.6.1

### Patch Changes

- [#588](https://github.com/eBay/evo-web/pull/588) [`0605956`](https://github.com/eBay/evo-web/commit/06059563b9dcf3a29cf7a8483f529638269bcd3f) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - feat(EbayBarChart): Add new React EbayBarChart component
  fix(ebay-bar-chart): use correct data structure to render the bar charts

- [#597](https://github.com/eBay/evo-web/pull/597) [`606295b`](https://github.com/eBay/evo-web/commit/606295b60a7202b2ec87032f5632ee02b4134015) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Update makeup

- [#602](https://github.com/eBay/evo-web/pull/602) [`4e1b7d1`](https://github.com/eBay/evo-web/commit/4e1b7d180fde962112bb831d85f79a009496092b) Thanks [@patrickufer](https://github.com/patrickufer)! - fix(ebay-video): use Shaka Player.attach() method

- [#570](https://github.com/eBay/evo-web/pull/570) [`5d5eaf8`](https://github.com/eBay/evo-web/commit/5d5eaf8841903b600dff2db2eb9d805f472822cc) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - **@ebay/ui-core-react:** Align video component with Marko implementation and shaka-player v5 - refactor to declarative approach with createPortal, implement missing controls, fix icon re-rendering and autoplay behavior.

  **@ebay/ebayui-core:** Add accessible button wrapper for play button.

  **@ebay/skin:** Add button reset styles for shaka-play-button.

## 16.6.0

### Minor Changes

- [#535](https://github.com/eBay/evo-web/pull/535) [`9e8e718`](https://github.com/eBay/evo-web/commit/9e8e7185f6f4dca396cdc1c1223c2178371e06b6) Thanks [@agliga](https://github.com/agliga)! - feat(accordion): added support for leading icon

## 16.5.3

### Patch Changes

- [#553](https://github.com/eBay/evo-web/pull/553) [`1be72e3`](https://github.com/eBay/evo-web/commit/1be72e3c4a195be81b3a0e3802d915e65e7dfd7f) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Update peer dependency

- [#560](https://github.com/eBay/evo-web/pull/560) [`04b3b12`](https://github.com/eBay/evo-web/commit/04b3b125a695a9096e54a16805687dae7afbc9c9) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix floating UI loading bug

## 16.5.2

### Patch Changes

- [#547](https://github.com/eBay/evo-web/pull/547) [`57b379c`](https://github.com/eBay/evo-web/commit/57b379ca1f759ab5541df47e74fe7bcc01db0a1a) Thanks [@patrickufer](https://github.com/patrickufer)! - fix(video): null reference error on play/pause

## 16.5.1

### Patch Changes

- [#545](https://github.com/eBay/evo-web/pull/545) [`12d07a2`](https://github.com/eBay/evo-web/commit/12d07a22da57df49cfa48e6ca9ba95a314c72544) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Prevent auto-fullscreen on video component

## 16.5.0

### Minor Changes

- [#522](https://github.com/eBay/evo-web/pull/522) [`c7e00f9`](https://github.com/eBay/evo-web/commit/c7e00f9503ff721ae5b80e258cc5670af7b7d5dd) Thanks [@agliga](https://github.com/agliga)! - feat(video): updated shaka player to the latest and fixed several bugs

## 16.4.1

### Patch Changes

- [#537](https://github.com/eBay/evo-web/pull/537) [`47e4ee8`](https://github.com/eBay/evo-web/commit/47e4ee859c54abeb4818b0d4a312301de39da2b5) Thanks [@agliga](https://github.com/agliga)! - fix(@internal): fixed noop-for-node exports

## 16.4.0

### Minor Changes

- [#529](https://github.com/eBay/evo-web/pull/529) [`ea905f1`](https://github.com/eBay/evo-web/commit/ea905f1a5d5ba0d82afbef22275555bc3a9f9710) Thanks [@agliga](https://github.com/agliga)! - fix(tips): only calculate position of tooltips when its open
  fix(floating-ui): added async loading for floating-ui library

### Patch Changes

- [#524](https://github.com/eBay/evo-web/pull/524) [`9117681`](https://github.com/eBay/evo-web/commit/91176816e5b09c47807b81cf40725a2d4bcfb8b0) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(eek): add a11y docs, remove redundant aria-hidden

## 16.3.3

### Patch Changes

- [#517](https://github.com/eBay/evo-web/pull/517) [`c0fd9ae`](https://github.com/eBay/evo-web/commit/c0fd9ae99ace575d40ce9c45794844c1dde41fc8) Thanks [@patrickufer](https://github.com/patrickufer)! - fix(video): window focus event should not autoplay if video not in viewport

## 16.3.2

### Patch Changes

- [#492](https://github.com/eBay/evo-web/pull/492) [`77d5f15`](https://github.com/eBay/evo-web/commit/77d5f156d76075890c9e22936ab28e44654bb4d7) Thanks [@agliga](https://github.com/agliga)! - fix(accordion): added a delay in animation to trigger only when component is interacted

## 16.3.1

### Patch Changes

- [#491](https://github.com/eBay/evo-web/pull/491) [`5d116f6`](https://github.com/eBay/evo-web/commit/5d116f679b0f8ded626a5f855e82814a2415a85e) Thanks [@agliga](https://github.com/agliga)! - fix(icons): fixed icon sizing

## 16.3.0

### Minor Changes

- [#461](https://github.com/eBay/evo-web/pull/461) [`f18a9bb`](https://github.com/eBay/evo-web/commit/f18a9bb8a7f4f4f06b78b602c90c430bfbc7a6da) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Updated icons

## 16.2.0

### Minor Changes

- [#429](https://github.com/eBay/evo-web/pull/429) [`439a1c0`](https://github.com/eBay/evo-web/commit/439a1c04b9db435b9a76ead0d2eff150e31a893b) Thanks [@agliga](https://github.com/agliga)! - feat(dropdowns): added option to flip dropdown

- [#434](https://github.com/eBay/evo-web/pull/434) [`db7d0af`](https://github.com/eBay/evo-web/commit/db7d0afbeb36dae32c4ea310eb816b46fb6c3f56) Thanks [@agliga](https://github.com/agliga)! - feat(file-preview-card): added a11yMenuButtonText

### Patch Changes

- [#459](https://github.com/eBay/evo-web/pull/459) [`7ea96ae`](https://github.com/eBay/evo-web/commit/7ea96aee5537325135f6d86da17182948ddeb4f5) Thanks [@patrickufer](https://github.com/patrickufer)! - feat: (video) add auto-pause on window.blur

- [#447](https://github.com/eBay/evo-web/pull/447) [`e780e13`](https://github.com/eBay/evo-web/commit/e780e130fc10c337784d171e76f2debd977c996d) Thanks [@agliga](https://github.com/agliga)! - fix(tips): fixed issue with small screens not fitting correctly

## 16.1.0

### Minor Changes

- [#422](https://github.com/eBay/evo-web/pull/422) [`a4ecde1`](https://github.com/eBay/evo-web/commit/a4ecde100980e065b795b6acbd39b99177933a52) Thanks [@agliga](https://github.com/agliga)! - feat(tabs): added large variant and cleaned up tab spacing

- [`cae0ba5`](https://github.com/eBay/evo-web/commit/cae0ba51a5c63a0fc76894d4b92b8fd89d412110) Thanks [@agliga](https://github.com/agliga)! - feat(icons): added new icons (#380)

### Patch Changes

- [#413](https://github.com/eBay/evo-web/pull/413) [`df550f5`](https://github.com/eBay/evo-web/commit/df550f5f7d009511f37c4764d1981ca2959d77fa) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - fix(avatar): add alt="" to img for accessibility

  Fixed accessibility issue where avatar images were announced twice by assistive technologies. The img element inside role="img" containers now has alt="" to prevent double announcement.

## 16.0.0

### Major Changes

- [`feffa15`](https://github.com/eBay/evo-web/commit/feffa1575a12028fc384b326674d088e3e466a9c) Thanks [@agliga](https://github.com/agliga)! - feat: removed marko 4 support

## 15.15.0

### Minor Changes

- [#399](https://github.com/eBay/evo-web/pull/399) [`d7833c9`](https://github.com/eBay/evo-web/commit/d7833c91dcef7df97148695722c11609af8cdf4a) Thanks [@agliga](https://github.com/agliga)! - feat(tabs): added disabled tabs

### Patch Changes

- [#394](https://github.com/eBay/evo-web/pull/394) [`025ce05`](https://github.com/eBay/evo-web/commit/025ce05397ae18d42817f09e69827ba87ca5f04b) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(star-select): trigger change event on focus

## 15.14.2

### Patch Changes

- [#373](https://github.com/eBay/evo-web/pull/373) [`ccb9fbc`](https://github.com/eBay/evo-web/commit/ccb9fbcadc06d4fde8b6125a820b9071ed6bf769) Thanks [@agliga](https://github.com/agliga)! - fix(menu-button): added nullish coalescing selector to focus

## 15.14.1

### Patch Changes

- [#370](https://github.com/eBay/evo-web/pull/370) [`8b88be1`](https://github.com/eBay/evo-web/commit/8b88be18522391055de9c93671fd5655bb71057e) Thanks [@patrickufer](https://github.com/patrickufer)! - fix(fake-menu-button): add `size` option `small` to type

## 15.14.0

### Minor Changes

- [`8d9cf6c`](https://github.com/eBay/evo-web/commit/8d9cf6c2928a84145c9b20c6eb93972e190660db) Thanks [@agliga](https://github.com/agliga)! - feat(icons): added new icons

### Patch Changes

- [#366](https://github.com/eBay/evo-web/pull/366) [`dfa3dfc`](https://github.com/eBay/evo-web/commit/dfa3dfc953ce43facf13e2ddd82812d288f6fceb) Thanks [@agliga](https://github.com/agliga)! - fix: toggled between true and false for aria-modal

## 15.13.1

### Patch Changes

- [#357](https://github.com/eBay/evo-web/pull/357) [`9efd6d6`](https://github.com/eBay/evo-web/commit/9efd6d68b99143ca11b6b8a4caf24459421dc883) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix bug with private fields in video

## 15.13.0

### Minor Changes

- [#336](https://github.com/eBay/evo-web/pull/336) [`8477558`](https://github.com/eBay/evo-web/commit/847755885393381ddbafe5b28c924556123789dd) Thanks [@vidyadrao](https://github.com/vidyadrao)! - enable compact layout for ebay-video

## 15.12.11

### Patch Changes

- [#353](https://github.com/eBay/evo-web/pull/353) [`9e13912`](https://github.com/eBay/evo-web/commit/9e13912a50e2a54588cc6d0f155735cd608d1b68) Thanks [@agliga](https://github.com/agliga)! - fix: added focus to menu-button when collapseOnSelect is set

## 15.12.10

### Patch Changes

- [#338](https://github.com/eBay/evo-web/pull/338) [`a709e97`](https://github.com/eBay/evo-web/commit/a709e974375aae17b25ff50698c2efbaa2106868) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Use new DS tokens

- [#348](https://github.com/eBay/evo-web/pull/348) [`0440713`](https://github.com/eBay/evo-web/commit/04407139302c098eba04b1df6464422e752aa02a) Thanks [@agliga](https://github.com/agliga)! - fix(select): added fluid attribute

- [`24964d5`](https://github.com/eBay/evo-web/commit/24964d541c7a5ccc080f4cbb723a5bad187e222c) Thanks [@agliga](https://github.com/agliga)! - fix(listbox-button): removed scroll key prevetor from listbox-button

## 15.12.9

### Patch Changes

- [#321](https://github.com/eBay/evo-web/pull/321) [`0e3cb3b`](https://github.com/eBay/evo-web/commit/0e3cb3bb390e68956b255c6e929220718929cec4) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix ebay-listbox: Prevent page scroll when using arrow keys in expanded listbox

## 15.12.8

### Patch Changes

- [#315](https://github.com/eBay/evo-web/pull/315) [`f64a6a3`](https://github.com/eBay/evo-web/commit/f64a6a36b16e321d80619f6cc157f5fdcba1c864) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - fix(filter-chip): pass href and disabled to the container

## 15.12.7

### Patch Changes

- [`1d5ffb3`](https://github.com/eBay/evo-web/commit/1d5ffb326e2c6baf7aa04bd0aa3275a9c55ba8d2) Thanks [@agliga](https://github.com/agliga)! - fix(icon): removed fill from clock-12

## 15.12.6

### Patch Changes

- [`c0da5f6`](https://github.com/eBay/evo-web/commit/c0da5f64f48cdbb721dde1c464a650e302a9d171) Thanks [@agliga](https://github.com/agliga)! - fix: updated marko to allow typescript types to be stipped properly in compiled code

## 15.12.5

### Patch Changes

- [`c222cf5`](https://github.com/eBay/evo-web/commit/c222cf5279144902cae284fe2816ce20f33cf283) Thanks [@agliga](https://github.com/agliga)! - fix: updated marko to fix compile output issue

## 15.12.4

### Patch Changes

- [#292](https://github.com/eBay/evo-web/pull/292) [`8658f6d`](https://github.com/eBay/evo-web/commit/8658f6db8dc1db24b8a172a2654d49859dfe98d5) Thanks [@agliga](https://github.com/agliga)! - fix(carousel): set defaults to aria-roledescription if undefined

## 15.12.3

### Patch Changes

- [#289](https://github.com/eBay/evo-web/pull/289) [`4c73875`](https://github.com/eBay/evo-web/commit/4c738751a550bb7e2e9319792fcc0f528327653c) Thanks [@agliga](https://github.com/agliga)! - fix(video): fixed several bugs on resize and undefined variables

- [#283](https://github.com/eBay/evo-web/pull/283) [`b80ac35`](https://github.com/eBay/evo-web/commit/b80ac354ab50a4ce7cee93e105389be1d274b46e) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(listbox, listbox-button): explicit announce selected state

- [#289](https://github.com/eBay/evo-web/pull/289) [`4c73875`](https://github.com/eBay/evo-web/commit/4c738751a550bb7e2e9319792fcc0f528327653c) Thanks [@agliga](https://github.com/agliga)! - fix(tourtip): added host container override

## 15.12.2

### Patch Changes

- [#287](https://github.com/eBay/evo-web/pull/287) [`4626373`](https://github.com/eBay/evo-web/commit/4626373f17f7b14872b5c53d55dcf241f7725e02) Thanks [@agliga](https://github.com/agliga)! - fix(chip): added type for event

- [`fc4bf34`](https://github.com/eBay/evo-web/commit/fc4bf34020f78c95956dbf0213d96036088b894b) Thanks [@agliga](https://github.com/agliga)! - fix(carousel): removed aria-roledescription and allow it to go through attribute spread

## 15.12.1

### Patch Changes

- [`4181f96`](https://github.com/eBay/evo-web/commit/4181f963e73dac946c972762048b04d5f6f6de73) Thanks [@agliga](https://github.com/agliga)! - fix(highcharts): fixed lasso loading

## 15.12.0

### Minor Changes

- [`646fed0`](https://github.com/eBay/evo-web/commit/646fed0d74beb86822c5825888152a316d7f3eba) Thanks [@agliga](https://github.com/agliga)! - feat(icons): added new icons #277

### Patch Changes

- [`b6d11c3`](https://github.com/eBay/evo-web/commit/b6d11c3cb1f7b616e2362861365fc59cab374a62) Thanks [@agliga](https://github.com/agliga)! - fix(icon-button): removed ariaLabel from destructure and allow it to spread

## 15.11.1

### Patch Changes

- [#271](https://github.com/eBay/evo-web/pull/271) [`97adeb9`](https://github.com/eBay/evo-web/commit/97adeb9373eec3bd07a5e32ec0ffb84fe08a6fd8) Thanks [@agliga](https://github.com/agliga)! - fix(selection-chip): moved animated logic to onCreate

## 15.11.0

### Minor Changes

- [`6775e83`](https://github.com/eBay/evo-web/commit/6775e83876884db6b38424b3a3197679dfff9a81) Thanks [@agliga](https://github.com/agliga)! - feat(icons): added new icons (#229)

- [#267](https://github.com/eBay/evo-web/pull/267) [`30708a1`](https://github.com/eBay/evo-web/commit/30708a1274f1f479f496b2897039c0cc9019180c) Thanks [@agliga](https://github.com/agliga)! - feat(menu/menu-button): added support for footer

### Patch Changes

- [#261](https://github.com/eBay/evo-web/pull/261) [`7b62edf`](https://github.com/eBay/evo-web/commit/7b62edf1daa66da87b79fec5b1c74ff5e51ac7bc) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Stop using private TypeScript types from Marko

## 15.10.0

### Minor Changes

- [#254](https://github.com/eBay/evo-web/pull/254) [`e75d24c`](https://github.com/eBay/evo-web/commit/e75d24caad5836de242aa2100d3680e5ee0445bc) Thanks [@agliga](https://github.com/agliga)! - feat(menu-button): added filter variant

## 15.9.0

### Minor Changes

- [#241](https://github.com/eBay/evo-web/pull/241) [`c342b51`](https://github.com/eBay/evo-web/commit/c342b51fef0bebab7e0284f7113807efe0fa259f) Thanks [@agliga](https://github.com/agliga)! - feat(card): added new component

### Patch Changes

- [#210](https://github.com/eBay/evo-web/pull/210) [`66463ee`](https://github.com/eBay/evo-web/commit/66463ee6cc8b07c6b65f616108daa4bafb663687) Thanks [@agliga](https://github.com/agliga)! - feat(chip): added selection and filter chip

- Updated dependencies [[`05d3c40`](https://github.com/eBay/evo-web/commit/05d3c4023776de1e2ac1f4c46b8e19dec2e3ddf6)]:
  - @ebay/skin@19.11.0

## 15.8.1

### Patch Changes

- [`819cb08`](https://github.com/eBay/evo-web/commit/819cb0804bd0e623e3ebe790f6098c3ad9267d91) Thanks [@agliga](https://github.com/agliga)! - feat(icons): generated new icons from skin

## 15.8.0

### Minor Changes

- [#186](https://github.com/eBay/evo-web/pull/186) [`54fb25b`](https://github.com/eBay/evo-web/commit/54fb25b8a443c6743b5cc09a9d5664670cce69c9) Thanks [@saiponnada](https://github.com/saiponnada)! - feat(panel-dialog): added prev button

### Patch Changes

- [`021acf9`](https://github.com/eBay/evo-web/commit/021acf913a24d80d0946cbe0c42f7dff32add247) Thanks [@agliga](https://github.com/agliga)! - fix(eek): updated a11y text

## 15.7.0

### Minor Changes

- [#173](https://github.com/eBay/evo-web/pull/173) [`68afb7a`](https://github.com/eBay/evo-web/commit/68afb7a0b610e456f04269fa05f76d3403aab878) Thanks [@agliga](https://github.com/agliga)! - feat(icons): added new icons (250608)

- [#172](https://github.com/eBay/evo-web/pull/172) [`8997ab9`](https://github.com/eBay/evo-web/commit/8997ab9291edf6c642bce9248efceb6e5e529c6d) Thanks [@agliga](https://github.com/agliga)! - feat(number-input): added animation

## 15.6.1

### Patch Changes

- [`6b371b1`](https://github.com/eBay/evo-web/commit/6b371b181345763495ec805239567a929fe5a7d8) Thanks [@agliga](https://github.com/agliga)! - fix(transition): fixed typo on reduced motion

## 15.6.0

### Minor Changes

- [#131](https://github.com/eBay/evo-web/pull/131) [`4f38946`](https://github.com/eBay/evo-web/commit/4f389462006f11d88f5052be893adbdcb8e226d4) Thanks [@agliga](https://github.com/agliga)! - feat(filter-input): new component

### Patch Changes

- [`729d2d7`](https://github.com/eBay/evo-web/commit/729d2d76bb41f5c1f8d55c79171f10fe2c8db05a) Thanks [@agliga](https://github.com/agliga)! - fix(transition): fixed typo on reduced motion

- [`cb289e0`](https://github.com/eBay/evo-web/commit/cb289e0458ec3c8321a171d7eacd9708582dd39d) Thanks [@agliga](https://github.com/agliga)! - fix(item-tile-group): added proper imports for skin classes

## 15.5.0

### Minor Changes

- [#121](https://github.com/eBay/evo-web/pull/121) [`60358d1`](https://github.com/eBay/evo-web/commit/60358d1d856181d2f375682587dc8f7a473272ed) Thanks [@agliga](https://github.com/agliga)! - feat(dialog): added new motion spec

- [#92](https://github.com/eBay/evo-web/pull/92) [`3206443`](https://github.com/eBay/evo-web/commit/32064432df66173efc78d83b9ce66f6bc6409d86) Thanks [@agliga](https://github.com/agliga)! - feat(number-input): added new component

- [#122](https://github.com/eBay/evo-web/pull/122) [`4dc6dd7`](https://github.com/eBay/evo-web/commit/4dc6dd77b4df3ec2dbea9701fb10257a93991738) Thanks [@agliga](https://github.com/agliga)! - feat(table): added frozen-header option

## 15.4.0

### Minor Changes

- [`c80173e`](https://github.com/eBay/evo-web/commit/c80173e2b5413507081d0ec3784a348496ba6b26) Thanks [@agliga](https://github.com/agliga)! - feat(icons): added new icons

## 15.3.0

### Minor Changes

- [`d31ec7c`](https://github.com/eBay/evo-web/commit/d31ec7cb540c2d7f1b114b7ffa003ce96feb10d2) Thanks [@agliga](https://github.com/agliga)! - fix(listbox-button, menu-button): content collapse on button re focus

- [`d31ec7c`](https://github.com/eBay/evo-web/commit/d31ec7cb540c2d7f1b114b7ffa003ce96feb10d2) Thanks [@agliga](https://github.com/agliga)! - feat: added item-tile, item-tile-group, and layout-grid

- [#13](https://github.com/eBay/evo-web/pull/13) [`7db1dec`](https://github.com/eBay/evo-web/commit/7db1dec746200f65330b0fff8a73f75a9e5997dd) Thanks [@agliga](https://github.com/agliga)! - feat(notice): added support for custom CTA button

- [`d31ec7c`](https://github.com/eBay/evo-web/commit/d31ec7cb540c2d7f1b114b7ffa003ce96feb10d2) Thanks [@agliga](https://github.com/agliga)! - fix(ccd): hide when min and max are not set

### Patch Changes

- [#11](https://github.com/eBay/evo-web/pull/11) [`304d3ad`](https://github.com/eBay/evo-web/commit/304d3adebb34d992c973873cf9882d737be73866) Thanks [@agliga](https://github.com/agliga)! - fix(filter-menu-button): removed focus from collapse and moved it to escape keydown

- [#10](https://github.com/eBay/evo-web/pull/10) [`7f3d6cf`](https://github.com/eBay/evo-web/commit/7f3d6cf044e940ea9fa36adb8e2bb34044b585cd) Thanks [@agliga](https://github.com/agliga)! - fix(snackbar-dialog): added action spread into snackbar dialog

- [#10](https://github.com/eBay/evo-web/pull/10) [`7f3d6cf`](https://github.com/eBay/evo-web/commit/7f3d6cf044e940ea9fa36adb8e2bb34044b585cd) Thanks [@agliga](https://github.com/agliga)! - fix: honor snackbar dialog input.open if type boolean

## 15.2.0

### Minor Changes

- [#2451](https://github.com/eBay/ebayui-core/pull/2451) [`9559cae`](https://github.com/eBay/ebayui-core/commit/9559cae4d39efba2a21597266437450448812613) Thanks [@saiponnada](https://github.com/saiponnada)! - feat(accordion): update expansion icon

- [#2452](https://github.com/eBay/ebayui-core/pull/2452) [`74fcd1f`](https://github.com/eBay/ebayui-core/commit/74fcd1fcdf48f7edc20c3b8ac6968d9608d50640) Thanks [@agliga](https://github.com/agliga)! - feat(video): updated to match new specs

- [#2453](https://github.com/eBay/ebayui-core/pull/2453) [`54351d9`](https://github.com/eBay/ebayui-core/commit/54351d9e260937adb30a4a9ca7e676c507dab171) Thanks [@agliga](https://github.com/agliga)! - feat(table): added loading body state

- [#2454](https://github.com/eBay/ebayui-core/pull/2454) [`9f857cb`](https://github.com/eBay/ebayui-core/commit/9f857cbd05f9d2b588af26906e799c8b0ef56edd) Thanks [@saiponnada](https://github.com/saiponnada)! - feat(skeleton): added example for grouped skeletons

- [#2446](https://github.com/eBay/ebayui-core/pull/2446) [`9bd9d23`](https://github.com/eBay/ebayui-core/commit/9bd9d23be6d1fc0c52d748d8ddbbfa3b6bd23561) Thanks [@agliga](https://github.com/agliga)! - fix(event-utils): updated to use key

### Patch Changes

- [#2445](https://github.com/eBay/ebayui-core/pull/2445) [`876dff4`](https://github.com/eBay/ebayui-core/commit/876dff44bfc1f3e4fda6bdfdc39577c51c71110c) Thanks [@agliga](https://github.com/agliga)! - fix(icon-btn): added swap to icon-link for href and target support

- [#2465](https://github.com/eBay/ebayui-core/pull/2465) [`46423cb`](https://github.com/eBay/ebayui-core/commit/46423cb9e671f2d8e79d2d6315592b7aa73c7837) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix carousel scrolling bug

## 15.1.4

### Patch Changes

- [#2455](https://github.com/eBay/ebayui-core/pull/2455) [`7c4b564`](https://github.com/eBay/ebayui-core/commit/7c4b564d132ddea8e4d027336b9b69a0cb733997) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix hydration for accordion

## 15.1.3

### Patch Changes

- [`101334e`](https://github.com/eBay/ebayui-core/commit/101334e94412c53f7e14886c64a216bb3cb50388) Thanks [@agliga](https://github.com/agliga)! - fix(dropdown): removed flip from middleware

## 15.1.2

### Patch Changes

- [`fbd39e8`](https://github.com/eBay/ebayui-core/commit/fbd39e8ced1dcea4a0def9c6db3889e1de63042c) Thanks [@agliga](https://github.com/agliga)! - feat(charts): removed less dependency

## 15.1.1

### Patch Changes

- [`34de91d`](https://github.com/eBay/ebayui-core/commit/34de91d94cfff6301fe31561a648e54cf443d940) Thanks [@agliga](https://github.com/agliga)! - chore: updated makeup-active-descendant to fix a problem with combobox jumping

## 15.1.0

### Minor Changes

- [#2433](https://github.com/eBay/ebayui-core/pull/2433) [`f82f058`](https://github.com/eBay/ebayui-core/commit/f82f058e140b5adae3694ff1fb0717f21ee0b8ba) Thanks [@agliga](https://github.com/agliga)! - feat(avatar): added image position option

- [#2426](https://github.com/eBay/ebayui-core/pull/2426) [`ac954a8`](https://github.com/eBay/ebayui-core/commit/ac954a8789de769487fba9d1414de57bc3b8f3c9) Thanks [@agliga](https://github.com/agliga)! - feat(textbox): added check to show prefix label only if floating is not set

- [`79efea5`](https://github.com/eBay/ebayui-core/commit/79efea5456b42b41fdcaa3db11201737b1e35a49) Thanks [@agliga](https://github.com/agliga)! - feat(dropdowns): added fixed strategy option

### Patch Changes

- [#2429](https://github.com/eBay/ebayui-core/pull/2429) [`d929e04`](https://github.com/eBay/ebayui-core/commit/d929e04aba285749d89d81a5453059ab62c10e52) Thanks [@agliga](https://github.com/agliga)! - fix(section-title): removed tabindex=-1 and aria-hidden from anchor tag

## 15.0.2

### Patch Changes

- [#2436](https://github.com/eBay/ebayui-core/pull/2436) [`7460452`](https://github.com/eBay/ebayui-core/commit/74604526f5a1e64916a1d7eacd18fe833abd0321) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix arrow function for Marko 4

## 15.0.1

### Patch Changes

- [#2420](https://github.com/eBay/ebayui-core/pull/2420) [`9b3c7a8`](https://github.com/eBay/ebayui-core/commit/9b3c7a802cc571402b7950969cd9506f4a8c9fcc) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Downgrade shaka-player to prevent autoplay bug

## 15.0.0

### Major Changes

- [#2384](https://github.com/eBay/ebayui-core/pull/2384) [`aad6f91`](https://github.com/eBay/ebayui-core/commit/aad6f91497c136185490bbf6218a8d38b1dd3093) Thanks [@agliga](https://github.com/agliga)! - fix(combobox): remove view all options
  `view-all-options` is no longer a valid option for combobox. Use `autocomplete: none` instead

- [#2415](https://github.com/eBay/ebayui-core/pull/2415) [`02f4e69`](https://github.com/eBay/ebayui-core/commit/02f4e69475226fe4265a951b5b0a6cd62f2eb3dd) Thanks [@agliga](https://github.com/agliga)! - feat(marko-json): changed all attribute tags to be singular

- [#2357](https://github.com/eBay/ebayui-core/pull/2357) [`549c3c3`](https://github.com/eBay/ebayui-core/commit/549c3c3f7369df4d7e3d0ae0fb3d7549ee315c17) Thanks [@saiponnada](https://github.com/saiponnada)! - feat(ebay-accordion): new component

- [#2381](https://github.com/eBay/ebayui-core/pull/2381) [`02f0cd8`](https://github.com/eBay/ebayui-core/commit/02f0cd887d0eb073bb1378ef515aa9e4db9d4d0a) Thanks [@agliga](https://github.com/agliga)! - feat(dropdowns): added support for floating-ui

- [#2413](https://github.com/eBay/ebayui-core/pull/2413) [`b2f1c6b`](https://github.com/eBay/ebayui-core/commit/b2f1c6baee10dbd2e238a3e5d26cf8f333948976) Thanks [@agliga](https://github.com/agliga)! - feat(notice): removed celebration from status

- [#2411](https://github.com/eBay/ebayui-core/pull/2411) [`57d2b60`](https://github.com/eBay/ebayui-core/commit/57d2b6009bdb25543845f30f0cc298d6d44a1c3f) Thanks [@agliga](https://github.com/agliga)! - chore: renamed ebay-fullscreen-dialog to ebay-fullscreen-dialog-deprecated and ebay-drawer-dialog to ebay-drawer-dialog-deprecated

- [#2406](https://github.com/eBay/ebayui-core/pull/2406) [`7dfbfce`](https://github.com/eBay/ebayui-core/commit/7dfbfce3d8b56d8895b130507666d5ce0010de43) Thanks [@agliga](https://github.com/agliga)! - chore: removed deprecated code

### Minor Changes

- [#2413](https://github.com/eBay/ebayui-core/pull/2413) [`e40437c`](https://github.com/eBay/ebayui-core/commit/e40437cf8c2e301ed00958831e14996b2fec2757) Thanks [@agliga](https://github.com/agliga)! - fix(ebay-table): update row-header attribute, removed aria-pressed

- [#2413](https://github.com/eBay/ebayui-core/pull/2413) [`6bddc30`](https://github.com/eBay/ebayui-core/commit/6bddc309ac8ffbff98302ec88ecd403e5c962723) Thanks [@agliga](https://github.com/agliga)! - Add area chart

### Patch Changes

- [#2407](https://github.com/eBay/ebayui-core/pull/2407) [`e40902f`](https://github.com/eBay/ebayui-core/commit/e40902f378ffdd69b79bab48356ada97725bd7a2) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Ensure custom styles are included in build

- [#2413](https://github.com/eBay/ebayui-core/pull/2413) [`c2b5b9d`](https://github.com/eBay/ebayui-core/commit/c2b5b9d6678516df4a7dc40aef5f37df1fad6b01) Thanks [@agliga](https://github.com/agliga)! - Refactor to simplify types

- [#2408](https://github.com/eBay/ebayui-core/pull/2408) [`eb53ada`](https://github.com/eBay/ebayui-core/commit/eb53adaf7b1380ffa13292a844f47c00549c5cfe) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Remove chevron from combobox

- [#2413](https://github.com/eBay/ebayui-core/pull/2413) [`bd170c2`](https://github.com/eBay/ebayui-core/commit/bd170c2448a49d2e3cc8f7441063b94f9b1156c5) Thanks [@agliga](https://github.com/agliga)! - TS fix for combobox

- [#2413](https://github.com/eBay/ebayui-core/pull/2413) [`21197e5`](https://github.com/eBay/ebayui-core/commit/21197e55618b0c01fb522d6417307d0e4c6d4877) Thanks [@agliga](https://github.com/agliga)! - Upgrade dependencies

- [#2413](https://github.com/eBay/ebayui-core/pull/2413) [`d316e9f`](https://github.com/eBay/ebayui-core/commit/d316e9f7eac27aea776d11ed5ed556c1928cfd9d) Thanks [@agliga](https://github.com/agliga)! - Updated the component-browser.ts file to reference shared attributes from tags-html.d.ts and added the Textbox class implementation.

## 14.6.9

### Patch Changes

- [#2402](https://github.com/eBay/ebayui-core/pull/2402) [`6fea187`](https://github.com/eBay/ebayui-core/commit/6fea187704aa350922c4cc4009a2cbea929340a0) Thanks [@agliga](https://github.com/agliga)! - fix(combobox): reverted removing of view all options

## 14.6.8

### Patch Changes

- [`55f2485`](https://github.com/eBay/ebayui-core/commit/55f24852abf3bbe501739f7d79268e97f61b4244) Thanks [@agliga](https://github.com/agliga)! - chore: updated shaka-player and model-viewer versions

- [`1b96861`](https://github.com/eBay/ebayui-core/commit/1b96861b9ae2380cf422ce129aeb208866d43683) Thanks [@agliga](https://github.com/agliga)! - fix(video): removed report from last argument

## 14.6.7

### Patch Changes

- [`2cbf433`](https://github.com/eBay/ebayui-core/commit/2cbf43374041102ae8598f00bbf9e83af3cf874c) Thanks [@agliga](https://github.com/agliga)! - fix(@internal): added correct lasso remap

## 14.6.6

### Patch Changes

- [#2377](https://github.com/eBay/ebayui-core/pull/2377) [`06d6ae6`](https://github.com/eBay/ebayui-core/commit/06d6ae60cb3dff261c208666a1f985bcdd2f8eb4) Thanks [@agliga](https://github.com/agliga)! - fix(dialog): added request animation frame before running keyboardTrap

## 14.6.5

### Patch Changes

- [#2374](https://github.com/eBay/ebayui-core/pull/2374) [`20eebd9`](https://github.com/eBay/ebayui-core/commit/20eebd97ce4da58efb0d6a28c7558de2e4f129f9) Thanks [@agliga](https://github.com/agliga)! - chore(@internal): added split imports

## 14.6.4

### Patch Changes

- [#2367](https://github.com/eBay/ebayui-core/pull/2367) [`69acb3f`](https://github.com/eBay/ebayui-core/commit/69acb3f34c86dd2185016fcd759072ec65f2e6b4) Thanks [@agliga](https://github.com/agliga)! - fix(@internal): added commonjs support for older bundles

## 14.6.3

### Patch Changes

- [#2364](https://github.com/eBay/ebayui-core/pull/2364) [`086ffc8`](https://github.com/eBay/ebayui-core/commit/086ffc84c965ba60df233dad1c63d277539966ad) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Install three as a peer dependency

## 14.6.2

### Patch Changes

- [#2362](https://github.com/eBay/ebayui-core/pull/2362) [`d490819`](https://github.com/eBay/ebayui-core/commit/d4908190fae46de481bfb2149cae9cb5a92a0642) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix lasso issue

## 14.6.1

### Patch Changes

- [#2359](https://github.com/eBay/ebayui-core/pull/2359) [`5bc9ec1`](https://github.com/eBay/ebayui-core/commit/5bc9ec1701c9cf6d17236ba921b9b85cc5cf1a8c) Thanks [@agliga](https://github.com/agliga)! - feat(internal): added support for webpack 4

## 14.6.0

### Minor Changes

- [#2351](https://github.com/eBay/ebayui-core/pull/2351) [`8024cfe`](https://github.com/eBay/ebayui-core/commit/8024cfe2a7db3c6e21c0fbbe1edda25198358694) Thanks [@LuLaValva](https://github.com/LuLaValva)! - feat(eek): added size option

- [#2348](https://github.com/eBay/ebayui-core/pull/2348) [`981e76a`](https://github.com/eBay/ebayui-core/commit/981e76ac2d00d961a552a59dfa3914b3f1148516) Thanks [@saiponnada](https://github.com/saiponnada)! - docs(contributing): updated tests section

- [#2337](https://github.com/eBay/ebayui-core/pull/2337) [`9c308b4`](https://github.com/eBay/ebayui-core/commit/9c308b46736f2ac646cec07d4e92f2ada1a10954) Thanks [@agliga](https://github.com/agliga)! - feat: added async loading instead of cdn loader

- [#2352](https://github.com/eBay/ebayui-core/pull/2352) [`a5b2e69`](https://github.com/eBay/ebayui-core/commit/a5b2e6967a53593a2766f651ebed89328b7e093f) Thanks [@WinkeeFace](https://github.com/WinkeeFace)! - fix(ebay-carousel): fix width calculation for last pill when font not loaded (#2344)

## 14.5.1

### Patch Changes

- [#2345](https://github.com/eBay/ebayui-core/pull/2345) [`04956d5`](https://github.com/eBay/ebayui-core/commit/04956d5abf3d9d5ae1abd0787656745293c2899e) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(combobox): updated to default filtering behavior

## 14.5.0

### Minor Changes

- [#2330](https://github.com/eBay/ebayui-core/pull/2330) [`9ebb7c9`](https://github.com/eBay/ebayui-core/commit/9ebb7c92885b3beef4266639513297e8af74cdd0) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Search header for filter menu & filter menu button

- [#2320](https://github.com/eBay/ebayui-core/pull/2320) [`73ff807`](https://github.com/eBay/ebayui-core/commit/73ff807fa1d9989ece78b9c5482d40b4351e2f49) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(combobox): added viewAllOptions control

- [#2319](https://github.com/eBay/ebayui-core/pull/2319) [`a41ae29`](https://github.com/eBay/ebayui-core/commit/a41ae2928ea9301a6bda8ca5dbce835519777b99) Thanks [@saiponnada](https://github.com/saiponnada)! - feat(carousel): respect reduced-motion during autoplay

- [#2327](https://github.com/eBay/ebayui-core/pull/2327) [`30b5859`](https://github.com/eBay/ebayui-core/commit/30b58590f04f3ef65a96f6026b182b8947e9c964) Thanks [@agliga](https://github.com/agliga)! - ebay-ccd: new component

### Patch Changes

- [#2324](https://github.com/eBay/ebayui-core/pull/2324) [`60ebb19`](https://github.com/eBay/ebayui-core/commit/60ebb196d8dc0f1a2bf443d62c1dedab33987a61) Thanks [@UDAY556](https://github.com/UDAY556)! - Added localization for ebay-video component

- [#2332](https://github.com/eBay/ebayui-core/pull/2332) [`c006353`](https://github.com/eBay/ebayui-core/commit/c00635390b9c302cce10135d2f59b6a22c298019) Thanks [@ArtBlue](https://github.com/ArtBlue)! - refactor(storybook/examples): fully migrate stories and examples to typescript

## 14.4.1

### Patch Changes

- [#2315](https://github.com/eBay/ebayui-core/pull/2315) [`d53c7f6`](https://github.com/eBay/ebayui-core/commit/d53c7f6df4081796667c576c8a95b0a70cd364fe) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix collapseOnSelect

## 14.4.0

### Minor Changes

- [#2289](https://github.com/eBay/ebayui-core/pull/2289) [`c32467f`](https://github.com/eBay/ebayui-core/commit/c32467fd9e1262582beaa5c54ce3bb247f551b70) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add ebay-file-preview-card and ebay-file-preview-card-group

- [#2308](https://github.com/eBay/ebayui-core/pull/2308) [`6bd3dee`](https://github.com/eBay/ebayui-core/commit/6bd3deeb9f260860a2b682aae26f4784561ee230) Thanks [@agliga](https://github.com/agliga)! - feat(ebay-table): support column type layout and icon-action

- [#2308](https://github.com/eBay/ebayui-core/pull/2308) [`5ad8039`](https://github.com/eBay/ebayui-core/commit/5ad8039ce493de56a739d38433b5474faa7ce327) Thanks [@agliga](https://github.com/agliga)! - fix(combobox): remove role-description attribute

- [#2308](https://github.com/eBay/ebayui-core/pull/2308) [`8e95e94`](https://github.com/eBay/ebayui-core/commit/8e95e94f6bb508e50baf05365b40850d27f889d1) Thanks [@agliga](https://github.com/agliga)! - Add ebay-file-input

- [#2308](https://github.com/eBay/ebayui-core/pull/2308) [`e2f71a3`](https://github.com/eBay/ebayui-core/commit/e2f71a34beeb687f0ddf1b45b9f77a463a7c6f31) Thanks [@agliga](https://github.com/agliga)! - feat(ebay-table): ebay-table base component with density attribute

- [#2291](https://github.com/eBay/ebayui-core/pull/2291) [`a23c4ec`](https://github.com/eBay/ebayui-core/commit/a23c4ecb58d0887f3be2b7996e6efbda5dbccfa7) Thanks [@bill-min](https://github.com/bill-min)! - feat(ebay-table): suppport column sorting

- [#2308](https://github.com/eBay/ebayui-core/pull/2308) [`dc1460b`](https://github.com/eBay/ebayui-core/commit/dc1460b151d6894f97c21803789f641fc4d1979b) Thanks [@agliga](https://github.com/agliga)! - feat(ebay-table): adding support for selection mode

### Patch Changes

- [#2308](https://github.com/eBay/ebayui-core/pull/2308) [`6cdc7f1`](https://github.com/eBay/ebayui-core/commit/6cdc7f11211a126a70243d69cf597087462fef67) Thanks [@agliga](https://github.com/agliga)! - Fix clearing behavior for calendar and date-textbox

- [#2308](https://github.com/eBay/ebayui-core/pull/2308) [`7e82613`](https://github.com/eBay/ebayui-core/commit/7e8261332d8b39ddafc62bd7a837339a94bd49bf) Thanks [@agliga](https://github.com/agliga)! - Update TS

- [#2310](https://github.com/eBay/ebayui-core/pull/2310) [`11532a6`](https://github.com/eBay/ebayui-core/commit/11532a681defc8585e900566def3b452e8893c19) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Update types to encourage modern attr tag syntax

- [#2306](https://github.com/eBay/ebayui-core/pull/2306) [`047647b`](https://github.com/eBay/ebayui-core/commit/047647bf1c410daf5516912519e7db368f2bc61a) Thanks [@JereMIbq1995](https://github.com/JereMIbq1995)! - ebay-video: shaka config can now be added as input

## 14.3.0

### Minor Changes

- [#2253](https://github.com/eBay/ebayui-core/pull/2253) [`b8110ef`](https://github.com/eBay/ebayui-core/commit/b8110ef70840ed1f8625e88fce2f0b230b32ae46) Thanks [@agliga](https://github.com/agliga)! - tech-debt: swapped tests to vitest

- [#2257](https://github.com/eBay/ebayui-core/pull/2257) [`9469d34`](https://github.com/eBay/ebayui-core/commit/9469d34dee7ebc46de2bdd98c04668d36079c8db) Thanks [@agliga](https://github.com/agliga)! - fix(phone-input): updated mask to work on safari

### Patch Changes

- [#2266](https://github.com/eBay/ebayui-core/pull/2266) [`53442d4`](https://github.com/eBay/ebayui-core/commit/53442d41316da778442d07f40f9a8cd6f4a35606) Thanks [@agliga](https://github.com/agliga)! - fix(listbox/textbox): updated marko-jsons

- [#2272](https://github.com/eBay/ebayui-core/pull/2272) [`899f082`](https://github.com/eBay/ebayui-core/commit/899f0821ca687601303f0cd2734bff414d13ce6c) Thanks [@lorenzolevy](https://github.com/lorenzolevy)! - Adds esModuleInterop flag in tsconfig to avoid importing undefined default property for line-chart tooltip module

- [#2262](https://github.com/eBay/ebayui-core/pull/2262) [`e9d0c66`](https://github.com/eBay/ebayui-core/commit/e9d0c6692591d593453dcf92e6ef75b4a61e5005) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Make overflow icon sizes consistent

- [#2238](https://github.com/eBay/ebayui-core/pull/2238) [`cd855f1`](https://github.com/eBay/ebayui-core/commit/cd855f16b2f2cefe706dda064a6e8007f2d5279f) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Change default number of pages for pagination

- [#2268](https://github.com/eBay/ebayui-core/pull/2268) [`661f98d`](https://github.com/eBay/ebayui-core/commit/661f98dcf39bf45d88ee5cdf086fa66ad881df6b) Thanks [@agliga](https://github.com/agliga)! - feat(menu/filter-menu): added keydown events and attributes

- [#2273](https://github.com/eBay/ebayui-core/pull/2273) [`514350e`](https://github.com/eBay/ebayui-core/commit/514350eb91ef142b1357a4ed4e5a21f0fbee3ab6) Thanks [@lorenzolevy](https://github.com/lorenzolevy)! - fix(line-chart): adds renderTooltipOutside input to allow for renders in modal

- [#2256](https://github.com/eBay/ebayui-core/pull/2256) [`d7edf41`](https://github.com/eBay/ebayui-core/commit/d7edf41c2d6760b3c75211391b392ddac053c79c) Thanks [@lorenzolevy](https://github.com/lorenzolevy)! - fix(line-chart): updated deprecated token for tooltip bg

## 14.2.0

### Minor Changes

- [#2228](https://github.com/eBay/ebayui-core/pull/2228) [`b1f4dc1`](https://github.com/eBay/ebayui-core/commit/b1f4dc101360979f59017509632ba6bfbd9ec3a1) Thanks [@ArtBlue](https://github.com/ArtBlue)! - feat(toggle-button-group): added min columns option

### Patch Changes

- [#2242](https://github.com/eBay/ebayui-core/pull/2242) [`155233f`](https://github.com/eBay/ebayui-core/commit/155233fee23c318d4aa41195b6a83610ab166d0a) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Menu button single item fix

- [#2248](https://github.com/eBay/ebayui-core/pull/2248) [`2273d56`](https://github.com/eBay/ebayui-core/commit/2273d5644287d10f6bc2055d1bae495b37351337) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Update toggle button types

- [#2246](https://github.com/eBay/ebayui-core/pull/2246) [`81a3106`](https://github.com/eBay/ebayui-core/commit/81a31066ffcdae15e7ae7c5197df2d8ad47a181e) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Use local time in calendar

## 14.1.0

### Minor Changes

- [#2224](https://github.com/eBay/ebayui-core/pull/2224) [`658fda8`](https://github.com/eBay/ebayui-core/commit/658fda81bb81c45de842892e57ab23359a319f59) Thanks [@agliga](https://github.com/agliga)! - ebay-details: updated chevron to be 16 from 12

### Patch Changes

- [#2211](https://github.com/eBay/ebayui-core/pull/2211) [`371d277`](https://github.com/eBay/ebayui-core/commit/371d2778358820b384a7f2c065e8ddf4da9a4fe1) Thanks [@agliga](https://github.com/agliga)! - fix(carousel): removed flickering from controlled

- [#2224](https://github.com/eBay/ebayui-core/pull/2224) [`abe01b8`](https://github.com/eBay/ebayui-core/commit/abe01b80d48c9fb7c6716f6ad4585f3fecd11c69) Thanks [@agliga](https://github.com/agliga)! - Override fr-CA date formatting

- [#2219](https://github.com/eBay/ebayui-core/pull/2219) [`3c84bb4`](https://github.com/eBay/ebayui-core/commit/3c84bb418998b8c991796aba91cf3bda7917d08a) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Edit lightbox dialog documentation

## 14.0.2

### Patch Changes

- [`44e2331`](https://github.com/eBay/ebayui-core/commit/44e2331c10c3155c0d1588822072ec28807db221) Thanks [@agliga](https://github.com/agliga)! - ebay-icon: fixed information icon color typo

- [#2213](https://github.com/eBay/ebayui-core/pull/2213) [`9bdbe20`](https://github.com/eBay/ebayui-core/commit/9bdbe20314d96a67ba7f70af7c3a9e0eca33e1bb) Thanks [@agliga](https://github.com/agliga)! - icon-button: added aria-label support in storybook

## 14.0.1

### Patch Changes

- [#2216](https://github.com/eBay/ebayui-core/pull/2216) [`ef45eef`](https://github.com/eBay/ebayui-core/commit/ef45eef00557a39ab4dceea89b1c1569a95d9fac) Thanks [@agliga](https://github.com/agliga)! - icon: fixed legacy program badge, added color to filled icons, fixed fit icons

## 14.0.0

### Major Changes

- [#2191](https://github.com/eBay/ebayui-core/pull/2191) [`1290638`](https://github.com/eBay/ebayui-core/commit/129063895b51d733417923db313975895e4ace60) Thanks [@LuLaValva](https://github.com/LuLaValva)! - feat(date-textbox): localize date placeholders

- [#2196](https://github.com/eBay/ebayui-core/pull/2196) [`80f76ae`](https://github.com/eBay/ebayui-core/commit/80f76aeffe2a07e96b2c2c8b5eeedf43f80735ff) Thanks [@agliga](https://github.com/agliga)! - ebay-chips: changed a11yDeleteButton to a11yDeleteButtonText

- [#2196](https://github.com/eBay/ebayui-core/pull/2196) [`e149501`](https://github.com/eBay/ebayui-core/commit/e149501f91213435644e3445d490d06ccb187ef0) Thanks [@agliga](https://github.com/agliga)! - ebay-icon: synced with class changes

- [#2199](https://github.com/eBay/ebayui-core/pull/2199) [`80f7185`](https://github.com/eBay/ebayui-core/commit/80f71850ce3a0ea1f5e7d730e834e9ea2c8c2e39) Thanks [@agliga](https://github.com/agliga)! - feat(toggle-button-group): removed columns and changed ul layout

- [#2193](https://github.com/eBay/ebayui-core/pull/2193) [`dac2644`](https://github.com/eBay/ebayui-core/commit/dac2644e6d5c8aa03816038fb735d220d38488f7) Thanks [@LuLaValva](https://github.com/LuLaValva)! - refactor(phone-input): use Intl for country names instead of hardcoding

- [#2196](https://github.com/eBay/ebayui-core/pull/2196) [`9812150`](https://github.com/eBay/ebayui-core/commit/981215044603915b94ea8791bbd94d201c910b29) Thanks [@agliga](https://github.com/agliga)! - lightbox-dialog: added large/fullscreen size

### Minor Changes

- [#2200](https://github.com/eBay/ebayui-core/pull/2200) [`2cbba20`](https://github.com/eBay/ebayui-core/commit/2cbba205f7cee8432a8e6ca804d9464f662bdb6a) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add prefix and postfix to textbox

- [#2202](https://github.com/eBay/ebayui-core/pull/2202) [`d535781`](https://github.com/eBay/ebayui-core/commit/d535781ac847d4909f65feeef17c7a5cc8083a01) Thanks [@agliga](https://github.com/agliga)! - feat(listbox-button): added postfix-label

## 14.0.0-next.0

### Major Changes

- [#2191](https://github.com/eBay/ebayui-core/pull/2191) [`1290638`](https://github.com/eBay/ebayui-core/commit/129063895b51d733417923db313975895e4ace60) Thanks [@LuLaValva](https://github.com/LuLaValva)! - feat(date-textbox): localize date placeholders

- [#2196](https://github.com/eBay/ebayui-core/pull/2196) [`80f76ae`](https://github.com/eBay/ebayui-core/commit/80f76aeffe2a07e96b2c2c8b5eeedf43f80735ff) Thanks [@agliga](https://github.com/agliga)! - ebay-chips: changed a11yDeleteButton to a11yDeleteButtonText

- [#2196](https://github.com/eBay/ebayui-core/pull/2196) [`e149501`](https://github.com/eBay/ebayui-core/commit/e149501f91213435644e3445d490d06ccb187ef0) Thanks [@agliga](https://github.com/agliga)! - ebay-icon: synced with class changes

- [#2199](https://github.com/eBay/ebayui-core/pull/2199) [`80f7185`](https://github.com/eBay/ebayui-core/commit/80f71850ce3a0ea1f5e7d730e834e9ea2c8c2e39) Thanks [@agliga](https://github.com/agliga)! - feat(toggle-button-group): removed columns and changed ul layout

- [#2193](https://github.com/eBay/ebayui-core/pull/2193) [`dac2644`](https://github.com/eBay/ebayui-core/commit/dac2644e6d5c8aa03816038fb735d220d38488f7) Thanks [@LuLaValva](https://github.com/LuLaValva)! - refactor(phone-input): use Intl for country names instead of hardcoding

- [#2196](https://github.com/eBay/ebayui-core/pull/2196) [`9812150`](https://github.com/eBay/ebayui-core/commit/981215044603915b94ea8791bbd94d201c910b29) Thanks [@agliga](https://github.com/agliga)! - lightbox-dialog: added large/fullscreen size

### Minor Changes

- [#2200](https://github.com/eBay/ebayui-core/pull/2200) [`2cbba20`](https://github.com/eBay/ebayui-core/commit/2cbba205f7cee8432a8e6ca804d9464f662bdb6a) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add prefix and postfix to textbox

- [#2202](https://github.com/eBay/ebayui-core/pull/2202) [`d535781`](https://github.com/eBay/ebayui-core/commit/d535781ac847d4909f65feeef17c7a5cc8083a01) Thanks [@agliga](https://github.com/agliga)! - feat(listbox-button): added postfix-label

## 13.5.2

### Patch Changes

- [#2187](https://github.com/eBay/ebayui-core/pull/2187) [`b294759`](https://github.com/eBay/ebayui-core/commit/b294759fe896cce730d97c2467da2d085efe88e2) Thanks [@LuLaValva](https://github.com/LuLaValva)! - revert original export for date-utils

- [#2192](https://github.com/eBay/ebayui-core/pull/2192) [`569abba`](https://github.com/eBay/ebayui-core/commit/569abba8f2dfc8dc847a34cd7e852bd49ffe2b91) Thanks [@LuLaValva](https://github.com/LuLaValva)! - add info for invalid-date event

## 13.5.1

### Patch Changes

- [`81f420b`](https://github.com/eBay/ebayui-core/commit/81f420bcc9618651725ff3786779e808803e19a1) Thanks [@agliga](https://github.com/agliga)! - listbox-button: added reset for active descendant when there is a state change

## 13.5.0

### Minor Changes

- [#2160](https://github.com/eBay/ebayui-core/pull/2160) [`5c71772`](https://github.com/eBay/ebayui-core/commit/5c717724d00608146bc82fbe2680244843b30c12) Thanks [@LuLaValva](https://github.com/LuLaValva)! - feat: add localized formatting using date-fns

- [#2178](https://github.com/eBay/ebayui-core/pull/2178) [`88e0f01`](https://github.com/eBay/ebayui-core/commit/88e0f01c7c18a3ac82bc756241a656c89e7134c0) Thanks [@agliga](https://github.com/agliga)! - calendar: added default date override

- [#2171](https://github.com/eBay/ebayui-core/pull/2171) [`6b5d179`](https://github.com/eBay/ebayui-core/commit/6b5d179b88ffbb8f83ea3c6f7054ee0a9f315f2a) Thanks [@agliga](https://github.com/agliga)! - confirm-dialog: added reject on escape keypress

- [#2178](https://github.com/eBay/ebayui-core/pull/2178) [`88e0f01`](https://github.com/eBay/ebayui-core/commit/88e0f01c7c18a3ac82bc756241a656c89e7134c0) Thanks [@agliga](https://github.com/agliga)! - date-textbox: added disabled state

- [#2178](https://github.com/eBay/ebayui-core/pull/2178) [`88e0f01`](https://github.com/eBay/ebayui-core/commit/88e0f01c7c18a3ac82bc756241a656c89e7134c0) Thanks [@agliga](https://github.com/agliga)! - chore: updated makeup-floating-label to fix placeholder shifting on select

### Patch Changes

- [#2180](https://github.com/eBay/ebayui-core/pull/2180) [`ad640bc`](https://github.com/eBay/ebayui-core/commit/ad640bc9ceb383781c937a3a52c875010f3853df) Thanks [@LuLaValva](https://github.com/LuLaValva)! - fix(page-notice): update marko-tag.json

## 13.5.0-next.0

### Minor Changes

- [#2160](https://github.com/eBay/ebayui-core/pull/2160) [`5c71772`](https://github.com/eBay/ebayui-core/commit/5c717724d00608146bc82fbe2680244843b30c12) Thanks [@LuLaValva](https://github.com/LuLaValva)! - feat: add localized formatting using date-fns

- [#2172](https://github.com/eBay/ebayui-core/pull/2172) [`88e0f01`](https://github.com/eBay/ebayui-core/commit/88e0f01c7c18a3ac82bc756241a656c89e7134c0) Thanks [@github-actions](https://github.com/apps/github-actions)! - calendar: added default date override

- [#2171](https://github.com/eBay/ebayui-core/pull/2171) [`6b5d179`](https://github.com/eBay/ebayui-core/commit/6b5d179b88ffbb8f83ea3c6f7054ee0a9f315f2a) Thanks [@agliga](https://github.com/agliga)! - confirm-dialog: added reject on escape keypress

- [#2172](https://github.com/eBay/ebayui-core/pull/2172) [`88e0f01`](https://github.com/eBay/ebayui-core/commit/88e0f01c7c18a3ac82bc756241a656c89e7134c0) Thanks [@github-actions](https://github.com/apps/github-actions)! - date-textbox: added disabled state

- [#2172](https://github.com/eBay/ebayui-core/pull/2172) [`88e0f01`](https://github.com/eBay/ebayui-core/commit/88e0f01c7c18a3ac82bc756241a656c89e7134c0) Thanks [@github-actions](https://github.com/apps/github-actions)! - chore: updated makeup-floating-label to fix placeholder shifting on select

## 13.4.1

### Patch Changes

- [#2169](https://github.com/eBay/ebayui-core/pull/2169) [`c49973f`](https://github.com/eBay/ebayui-core/commit/c49973f3e502baa9cc281d4eb0da9831aff0072a) Thanks [@agliga](https://github.com/agliga)! - icon: removed flags from depdendencies

## 13.4.0

### Minor Changes

- [#2162](https://github.com/eBay/ebayui-core/pull/2162) [`275bdac`](https://github.com/eBay/ebayui-core/commit/275bdac4688733764c62ec98150119c7614bb9ef) Thanks [@agliga](https://github.com/agliga)! - phone-input: new component

- [#2157](https://github.com/eBay/ebayui-core/pull/2157) [`4f8e826`](https://github.com/eBay/ebayui-core/commit/4f8e826d9378eba7f39aed2de7785085e4ce99c7) Thanks [@agliga](https://github.com/agliga)! - ebay-date-textbox: added floating label support

- [#2156](https://github.com/eBay/ebayui-core/pull/2156) [`3322847`](https://github.com/eBay/ebayui-core/commit/332284786f11d42dafc7cf023087bd34894f191c) Thanks [@agliga](https://github.com/agliga)! - icon-button: added priority attribute

- [#2141](https://github.com/eBay/ebayui-core/pull/2141) [`7c26a76`](https://github.com/eBay/ebayui-core/commit/7c26a7647fdde40774f05f061daf84d202b5b621) Thanks [@cordeliadillon](https://github.com/cordeliadillon)! - progress-bar-expressive: new module

### Patch Changes

- [#2154](https://github.com/eBay/ebayui-core/pull/2154) [`3c1cb8e`](https://github.com/eBay/ebayui-core/commit/3c1cb8eb62f0eb47265fafe3e47502ade04b26bf) Thanks [@agliga](https://github.com/agliga)! - docs(snackbar): updated docs to support @action

## 13.4.0-next.0

### Minor Changes

- [`275bdac`](https://github.com/eBay/ebayui-core/commit/275bdac4688733764c62ec98150119c7614bb9ef) Thanks [@agliga](https://github.com/agliga)! - phone-input: new component

- [#2157](https://github.com/eBay/ebayui-core/pull/2157) [`4f8e826`](https://github.com/eBay/ebayui-core/commit/4f8e826d9378eba7f39aed2de7785085e4ce99c7) Thanks [@agliga](https://github.com/agliga)! - ebay-date-textbox: added floating label support

- [#2156](https://github.com/eBay/ebayui-core/pull/2156) [`3322847`](https://github.com/eBay/ebayui-core/commit/332284786f11d42dafc7cf023087bd34894f191c) Thanks [@agliga](https://github.com/agliga)! - icon-button: added priority attribute

- [#2141](https://github.com/eBay/ebayui-core/pull/2141) [`7c26a76`](https://github.com/eBay/ebayui-core/commit/7c26a7647fdde40774f05f061daf84d202b5b621) Thanks [@cordeliadillon](https://github.com/cordeliadillon)! - progress-bar-expressive: new module

### Patch Changes

- [#2154](https://github.com/eBay/ebayui-core/pull/2154) [`3c1cb8e`](https://github.com/eBay/ebayui-core/commit/3c1cb8eb62f0eb47265fafe3e47502ade04b26bf) Thanks [@agliga](https://github.com/agliga)! - docs(snackbar): updated docs to support @action

## 13.3.1

### Patch Changes

- [#2146](https://github.com/eBay/ebayui-core/pull/2146) [`4d93d4b`](https://github.com/eBay/ebayui-core/commit/4d93d4b034f1ea0a26f7fd51e06e999573194d08) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Notice base dismiss keydown fix

## 13.3.0

### Minor Changes

- [#2125](https://github.com/eBay/ebayui-core/pull/2125) [`6fac247`](https://github.com/eBay/ebayui-core/commit/6fac24752763c72f0584beb625402784adcddd44) Thanks [@agliga](https://github.com/agliga)! - education-notice: new component

- [#2139](https://github.com/eBay/ebayui-core/pull/2139) [`c1f16c2`](https://github.com/eBay/ebayui-core/commit/c1f16c2462fe0e25e140d48c47319168a88cd087) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(button): add partially disabled support to button variants

- [#2128](https://github.com/eBay/ebayui-core/pull/2128) [`a782388`](https://github.com/eBay/ebayui-core/commit/a78238835031034f815d15d9107ed9310fd881ca) Thanks [@agliga](https://github.com/agliga)! - tooltip-base: added options to disable floating-ui middleware

### Patch Changes

- [#2137](https://github.com/eBay/ebayui-core/pull/2137) [`3d7ac4b`](https://github.com/eBay/ebayui-core/commit/3d7ac4b43f8500e8d5269b396057639bafdd02e7) Thanks [@agliga](https://github.com/agliga)! - chips-combobox: changed icon to be 12px, added docs for placeholder, fixed a11y text for remove

- [#2142](https://github.com/eBay/ebayui-core/pull/2142) [`3cd7333`](https://github.com/eBay/ebayui-core/commit/3cd7333944522a11b5bcc917611641f5d07127c3) Thanks [@agliga](https://github.com/agliga)! - Fix education icon types

- [#2131](https://github.com/eBay/ebayui-core/pull/2131) [`8348891`](https://github.com/eBay/ebayui-core/commit/83488912147a4c4702f322ba38041d15613527d3) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix types for ebay-tourtip

- [#2136](https://github.com/eBay/ebayui-core/pull/2136) [`e064638`](https://github.com/eBay/ebayui-core/commit/e06463813047ce1ce8a6c5fe7596efeacac4e422) Thanks [@agliga](https://github.com/agliga)! - listbox-button: removed btn--form whenn listbox is borderless

## 13.3.0-next.0

### Minor Changes

- [#2125](https://github.com/eBay/ebayui-core/pull/2125) [`6fac247`](https://github.com/eBay/ebayui-core/commit/6fac24752763c72f0584beb625402784adcddd44) Thanks [@agliga](https://github.com/agliga)! - education-notice: new component

- [#2139](https://github.com/eBay/ebayui-core/pull/2139) [`c1f16c2`](https://github.com/eBay/ebayui-core/commit/c1f16c2462fe0e25e140d48c47319168a88cd087) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(button): add partially disabled support to button variants

- [#2128](https://github.com/eBay/ebayui-core/pull/2128) [`a782388`](https://github.com/eBay/ebayui-core/commit/a78238835031034f815d15d9107ed9310fd881ca) Thanks [@agliga](https://github.com/agliga)! - tooltip-base: added options to disable floating-ui middleware

### Patch Changes

- [#2137](https://github.com/eBay/ebayui-core/pull/2137) [`3d7ac4b`](https://github.com/eBay/ebayui-core/commit/3d7ac4b43f8500e8d5269b396057639bafdd02e7) Thanks [@agliga](https://github.com/agliga)! - chips-combobox: changed icon to be 12px, added docs for placeholder, fixed a11y text for remove

- [#2124](https://github.com/eBay/ebayui-core/pull/2124) [`3cd7333`](https://github.com/eBay/ebayui-core/commit/3cd7333944522a11b5bcc917611641f5d07127c3) Thanks [@github-actions](https://github.com/apps/github-actions)! - Fix education icon types

- [#2131](https://github.com/eBay/ebayui-core/pull/2131) [`8348891`](https://github.com/eBay/ebayui-core/commit/83488912147a4c4702f322ba38041d15613527d3) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix types for ebay-tourtip

- [#2136](https://github.com/eBay/ebayui-core/pull/2136) [`e064638`](https://github.com/eBay/ebayui-core/commit/e06463813047ce1ce8a6c5fe7596efeacac4e422) Thanks [@agliga](https://github.com/agliga)! - listbox-button: removed btn--form whenn listbox is borderless

## 13.2.4

### Patch Changes

- [#2134](https://github.com/eBay/ebayui-core/pull/2134) [`9ce7e55`](https://github.com/eBay/ebayui-core/commit/9ce7e55d9a87193171a725303f669e63f0ef7ad8) Thanks [@agliga](https://github.com/agliga)! - ebay-carousel: updated paddles to use 16px icons

- [`7b35647`](https://github.com/eBay/ebayui-core/commit/7b35647c375b83f25e08e170a7b0fce760ed7893) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix types for ebay-tourtip

## 13.2.3

### Patch Changes

- [#2122](https://github.com/eBay/ebayui-core/pull/2122) [`3937eff`](https://github.com/eBay/ebayui-core/commit/3937effb66dd35e7eaf0386280377f93f0b9a7ee) Thanks [@mkchang](https://github.com/mkchang)! - Fix signal custom class passthrough

## 13.2.2

### Patch Changes

- [#2112](https://github.com/eBay/ebayui-core/pull/2112) [`2e9da42`](https://github.com/eBay/ebayui-core/commit/2e9da42fbf82cc34d05f4418658001832b91d730) Thanks [@agliga](https://github.com/agliga)! - (ebay-icon): added gradient support for server

- [`8b21b40`](https://github.com/eBay/ebayui-core/commit/8b21b4037e13c1bf655f2374e54847ef006ff850) Thanks [@agliga](https://github.com/agliga)! - chore(ebay-icon): reimported icons from skin

## 13.2.1

### Patch Changes

- [#2110](https://github.com/eBay/ebayui-core/pull/2110) [`3f5edb2`](https://github.com/eBay/ebayui-core/commit/3f5edb2d92d12c59ce171c014c0ba20b2f798ac7) Thanks [@agliga](https://github.com/agliga)! - (ebay-tooltip-base): added option to ignore flip

- [`6042554`](https://github.com/eBay/ebayui-core/commit/60425549c4a785be1192390545bcca63c9488fdc) Thanks [@agliga](https://github.com/agliga)! - fix(listbox-button): added import for button styles

## 13.2.0

### Minor Changes

- [#2105](https://github.com/eBay/ebayui-core/pull/2105) [`5677ad9`](https://github.com/eBay/ebayui-core/commit/5677ad93623f99cca2fcd87a450f810c3aefa840) Thanks [@agliga](https://github.com/agliga)! - ebay-menu-button: fixed prefix label docs

- [#2105](https://github.com/eBay/ebayui-core/pull/2105) [`5677ad9`](https://github.com/eBay/ebayui-core/commit/5677ad93623f99cca2fcd87a450f810c3aefa840) Thanks [@agliga](https://github.com/agliga)! - ebay-tourtip: fixed shifting on page loads

- [#2105](https://github.com/eBay/ebayui-core/pull/2105) [`5677ad9`](https://github.com/eBay/ebayui-core/commit/5677ad93623f99cca2fcd87a450f810c3aefa840) Thanks [@agliga](https://github.com/agliga)! - Added auto publish to master

- [#2105](https://github.com/eBay/ebayui-core/pull/2105) [`5677ad9`](https://github.com/eBay/ebayui-core/commit/5677ad93623f99cca2fcd87a450f810c3aefa840) Thanks [@agliga](https://github.com/agliga)! - ebay-menu: fixed badge-aria-label docs

- [#2105](https://github.com/eBay/ebayui-core/pull/2105) [`5677ad9`](https://github.com/eBay/ebayui-core/commit/5677ad93623f99cca2fcd87a450f810c3aefa840) Thanks [@agliga](https://github.com/agliga)! - pass through attributes to ebay-confirm-dialog

## 13.2.0-next.0

### Minor Changes

- [`5677ad9`](https://github.com/eBay/ebayui-core/commit/5677ad93623f99cca2fcd87a450f810c3aefa840) Thanks [@agliga](https://github.com/agliga)! - ebay-menu-button: fixed prefix label docs

- [`5677ad9`](https://github.com/eBay/ebayui-core/commit/5677ad93623f99cca2fcd87a450f810c3aefa840) Thanks [@agliga](https://github.com/agliga)! - ebay-tourtip: fixed shifting on page loads

- [`5677ad9`](https://github.com/eBay/ebayui-core/commit/5677ad93623f99cca2fcd87a450f810c3aefa840) Thanks [@agliga](https://github.com/agliga)! - Added auto publish to master

- [`5677ad9`](https://github.com/eBay/ebayui-core/commit/5677ad93623f99cca2fcd87a450f810c3aefa840) Thanks [@agliga](https://github.com/agliga)! - ebay-menu: fixed badge-aria-label docs

- [`5677ad9`](https://github.com/eBay/ebayui-core/commit/5677ad93623f99cca2fcd87a450f810c3aefa840) Thanks [@agliga](https://github.com/agliga)! - pass through attributes to ebay-confirm-dialog

## 13.1.6

### Patch Changes

- [#2100](https://github.com/eBay/ebayui-core/pull/2100) [`277f12b`](https://github.com/eBay/ebayui-core/commit/277f12beaec60fb4d195932de189109d97931d82) Thanks [@LuLaValva](https://github.com/LuLaValva)! - fix segmented-buttons-import error

## 13.1.5

### Patch Changes

- [#2094](https://github.com/eBay/ebayui-core/pull/2094) [`182b335`](https://github.com/eBay/ebayui-core/commit/182b3353c5fa2a3574477db9c7888310a2cc025f) Thanks [@LuLaValva](https://github.com/LuLaValva)! - optimize icons with toJSON

## 13.1.4

### Patch Changes

- [#2096](https://github.com/eBay/ebayui-core/pull/2096) [`8217c8c`](https://github.com/eBay/ebayui-core/commit/8217c8cbad0f0b1f0335bcdec9e607f5e37aa031) Thanks [@agliga](https://github.com/agliga)! - added auto publish to master

A record of all notable changes are documented under [releases](https://github.com/eBay/ebayui-core/releases).

eBayUI-Core releases follow [Semantic Versioning](http://semver.org):

1. MAJOR version when we make incompatible API changes,
1. MINOR version when we add functionality in a backwards-compatible manner
1. PATCH version when we make backwards-compatible bug fixes.

Please remember to always read the release notes in full before upgrading major versions!
