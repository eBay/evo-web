# @evo-web/react

## 0.5.4

### Patch Changes

- [#1221](https://github.com/eBay/evo-web/pull/1221) [`e6c2d7e`](https://github.com/eBay/evo-web/commit/e6c2d7e389519618614096cfe37ad776c731c374) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Calendars mark the user's today, in their own time zone: `evo-calendar`, `EvoCalendar`, `EvoDateInput` and `EbayCalendar` read today in UTC, so it was a day off in the evening in the Americas and in the morning in Asia. A server-rendered calendar now also switches to the user's today, and its month, once it loads in a browser in a different time zone, without a React hydration mismatch.
  
  `toLocalISO` in `@ebay/ebayui-core` and `@ebay/ui-core-react` no longer depends on the `en-CA` locale formatting dates as YYYY-MM-DD.

- [#1218](https://github.com/eBay/evo-web/pull/1218) [`489129c`](https://github.com/eBay/evo-web/commit/489129c0b50d397c01c7618e1980568dc907e98e) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Floating labels move into fields: wrap an `EvoLabel` and its control in the new `EvoFloatingLabel`, which uses Skin's CSS so the label is in place before any JavaScript runs. `EvoTextarea`, `EvoSelect` and `EvoCombobox` remove `floatingLabel`, and `EvoTextarea` removes `floatingLabelStatic` (use `<EvoFloatingLabel static>`) and `opaqueLabel` (a label over a textarea is opaque without it). `EvoInput` keeps its own `floatingLabel` for now, and also works inside `EvoFloatingLabel`.

## 0.5.3

### Patch Changes

- [#1204](https://github.com/eBay/evo-web/pull/1204) [`4b4d0ee`](https://github.com/eBay/evo-web/commit/4b4d0ee055e3508e9dcb14aaaa299d0b24c09c39) Thanks [@ArtBlue](https://github.com/ArtBlue)! - The white Affirm payment icons (`affirm-white-12-colored`, `-18-colored`, `-24-colored`, `-32-colored`) show their dark outline again. Their background rectangle now sets `stroke-width="1"`, so it no longer inherits the `stroke-width: 0` that `svg.icon` sets.

- [#1209](https://github.com/eBay/evo-web/pull/1209) [`c999caf`](https://github.com/eBay/evo-web/commit/c999cafb37fccebcd760c40b1b1e4db54751256c) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - `EvoIcon`: repeated icons inside `<EvoIconProvider>` no longer cause a hydration mismatch. Each icon now renders a `<defs>` element on the server and the client. Only the first use of an icon puts its symbol inside it, so the server HTML still contains each symbol once.

## 0.5.2

### Patch Changes

- [#1164](https://github.com/eBay/evo-web/pull/1164) [`a203150`](https://github.com/eBay/evo-web/commit/a203150182b5ee915b726a6961a1cb0cc24cd7fb) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Declare `@floating-ui/react-dom` as a dependency. The type declarations of `useExpander` reference it, and it was only resolvable through npm hoisting, so strict package managers such as pnpm could not resolve those types.

- [#1175](https://github.com/eBay/evo-web/pull/1175) [`0b8748d`](https://github.com/eBay/evo-web/commit/0b8748d80661a9554fab19aaae0bc60d0f49331c) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Colored icons now get `width` and `height` attributes from their symbol's `viewBox`, so their width follows their aspect ratio, as Skin documents for `icon--{size}-colored`. Previously they rendered 0px wide in Safari; in Chrome the icon looked right but sat in a 300px-wide box, which now shrinks to the icon's real width.
  
  In `@evo-web/react`, colored icons also use the `icon--{size}-colored` class instead of the square `icon--{size}`, so they change from a square box to their real width (a 24px Afterpay icon goes from 24px to 38px wide), and the `EvoVideo` play button goes from 64×32px to 64×64px, matching `@ebay/ebayui-core`.

## 0.5.1

### Patch Changes

- [#1172](https://github.com/eBay/evo-web/pull/1172) [`47d0ea1`](https://github.com/eBay/evo-web/commit/47d0ea1a3846108ac3405671796f482d4708636f) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Remove the internal `type` input from `evo-badge`/`EvoBadge` (and the `BadgeType` export from `@evo-web/react/badge`). The badge now accepts `role`, defaulting to `"img"`; pass `null` to render it without a role.

- [#1123](https://github.com/eBay/evo-web/pull/1123) [`3dec11d`](https://github.com/eBay/evo-web/commit/3dec11d852b39a0df42403e9264603c73603658c) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add disabled state styles to filter-chip (default, selected, anchor, expressive and menu). The hover, focus and pressed state layer no longer applies to disabled anchors (no `href`, or `aria-disabled="true"`) in any component. evo-marko and evo-react filter chips use `aria-pressed` instead of `aria-selected` for their selected state, matching Skin.

- [#1131](https://github.com/eBay/evo-web/pull/1131) [`63b4c13`](https://github.com/eBay/evo-web/commit/63b4c1352c8d4802ab4d68956ab115e548702cbd) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Date inputs and the calendar read date order, separators and the first day of the week from `Intl` instead of a bundled CLDR snapshot, and placeholders use the initials of the localized part names.

- [#1150](https://github.com/eBay/evo-web/pull/1150) [`1126475`](https://github.com/eBay/evo-web/commit/11264751c561dfd6d2fbfcec15f0a6e929e46df2) Thanks [@LuLaValva](https://github.com/LuLaValva)! - number-input: render `<input type="text" inputmode="numeric" role="spinbutton">` with `aria-valuenow`/`aria-valuemin`/`aria-valuemax` instead of `type="number"` with `min`/`max`, so typed characters that aren't part of a whole number (such as a trailing period) are dropped. ArrowUp/ArrowDown still step the value. The input's DOM `value` is unchanged, but code that selects `input[type="number"]` or relies on native `min`/`max` validation needs updating.

## 0.5.0

### Minor Changes

- [#1113](https://github.com/eBay/evo-web/pull/1113) [`abcc70a`](https://github.com/eBay/evo-web/commit/abcc70a219b5402efc82f5896cdd8e4fdada2ca1) Thanks [@LuLaValva](https://github.com/LuLaValva)! - feat(ebay-tooltip,ebay-infotip,ebay-tourtip): add a `strategy` prop to the ebayui-core-react tips (`"absolute"` default, or `"fixed"`). Use `"fixed"` when a scrolling or `overflow: hidden` ancestor clips the overlay.
  
  feat(evo-tooltip,evo-infotip,evo-tourtip): add a `detachPopover` option to the evo-marko and evo-react tips. Use it when a scrolling or `overflow: hidden` ancestor clips the overlay.
  
  BREAKING: in evo-marko and evo-react, `strategy` is replaced by `detachPopover` on listbox-button, menu-button, fake-menu-button, combobox, date-input and date-range-input. Replace `strategy="fixed"` with `detachPopover`, and remove `strategy="absolute"`. evo-react's `ComboboxStrategy` type is removed.
  
  fix(ebay-listbox-button,ebay-menu-button,ebay-fake-menu-button,ebay-combobox,ebay-date-textbox): set the overlay's position from a passed `strategy`, so it matches what floating-ui computes.
  
  fix(ebay-tooltip,ebay-infotip,ebay-tourtip): declare `strategy` in `marko-tag.json`.
  
  fix(evo-listbox-button,evo-menu-button,evo-fake-menu-button,evo-date-input,evo-date-range-input): position the overlay against its container by default, matching the overlay's CSS.

### Patch Changes

- [#1086](https://github.com/eBay/evo-web/pull/1086) [`d6743e9`](https://github.com/eBay/evo-web/commit/d6743e91cfd55d330ad00b1c5805ebcc2ae417f5) Thanks [@saiponnada](https://github.com/saiponnada)! - Align embedded badge accessibility across Marko and React, including decorative icon-button badges and labelled menu badges.

- [#1102](https://github.com/eBay/evo-web/pull/1102) [`5af1b77`](https://github.com/eBay/evo-web/commit/5af1b7785836d70c4bf47c3f77c243d35060282d) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(breadcrumbs): use `aria-current="page"` for the current breadcrumb
  
  The last breadcrumb now exposes `aria-current="page"` instead of
  `aria-current="location"`.

- [#1126](https://github.com/eBay/evo-web/pull/1126) [`0325f7b`](https://github.com/eBay/evo-web/commit/0325f7bce3ca39c789d01cff63800d8b2963e7a4) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Mirror the calendar in RTL: flip the navigation chevrons and the range start/end fills, and make ArrowLeft/ArrowRight move by visual direction.

- [#1128](https://github.com/eBay/evo-web/pull/1128) [`c3f892b`](https://github.com/eBay/evo-web/commit/c3f892b4880a1d969708f8d3781d54e143a0e298) Thanks [@saiponnada](https://github.com/saiponnada)! - feat(icons): Add `hanger-20`, `rim-20`, and `trading-card-20` icons. Update `trading-card-16` artwork.

- [#1121](https://github.com/eBay/evo-web/pull/1121) [`595550a`](https://github.com/eBay/evo-web/commit/595550a9a536fce543de52c33979b24b433674a2) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Infer string union value types for Select and Accordion callbacks.

- [#1094](https://github.com/eBay/evo-web/pull/1094) [`f8470ef`](https://github.com/eBay/evo-web/commit/f8470efcc0cd2fb63d0d48a6e93341102910d7da) Thanks [@vinaycookscode](https://github.com/vinaycookscode)! - fix(infotip): remove `role="tooltip"` and `aria-labelledby` from the infotip overlay

- [#1011](https://github.com/eBay/evo-web/pull/1011) [`0ea1f00`](https://github.com/eBay/evo-web/commit/0ea1f00c82513a1222f2d021b5444309d03a9bc9) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoSelect component.

- [#1119](https://github.com/eBay/evo-web/pull/1119) [`90fa525`](https://github.com/eBay/evo-web/commit/90fa525ffefdea006925da325112940fd4e2f9db) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoSegmentedButtons component.

- [#1011](https://github.com/eBay/evo-web/pull/1011) [`0ea1f00`](https://github.com/eBay/evo-web/commit/0ea1f00c82513a1222f2d021b5444309d03a9bc9) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoMenuButton component.

- [#1107](https://github.com/eBay/evo-web/pull/1107) [`de8364c`](https://github.com/eBay/evo-web/commit/de8364ce2484fe19285961b2637ea0066dd9bbf2) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Restore uncontrolled field values and visual state when their associated form is reset, without firing change callbacks or applying canceled resets.

- [#1111](https://github.com/eBay/evo-web/pull/1111) [`9febb02`](https://github.com/eBay/evo-web/commit/9febb02962b95a2af37f280170d48c36674797f5) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(tooltip): stop setting `aria-expanded` on the tooltip host

## 0.4.11

### Patch Changes

- [#1005](https://github.com/eBay/evo-web/pull/1005) [`bc72dbd`](https://github.com/eBay/evo-web/commit/bc72dbd1f6aebee7a6b7812491b032360e713533) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoEducationNotice component.

- [#1076](https://github.com/eBay/evo-web/pull/1076) [`3690578`](https://github.com/eBay/evo-web/commit/36905785fec740849b8a9a68d03324a66fef23ca) Thanks [@sebxt](https://github.com/sebxt)! - fix(date-textbox,date-input): reject typed days that do not exist in the month, such as 02/30/2024

- [#991](https://github.com/eBay/evo-web/pull/991) [`bb03dad`](https://github.com/eBay/evo-web/commit/bb03dade29b09a4b603efbff8f44a5477bdf6d53) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoField component.

## 0.4.10

### Patch Changes

- [#1022](https://github.com/eBay/evo-web/pull/1022) [`4fce07c`](https://github.com/eBay/evo-web/commit/4fce07c2bf139feae5ff710a5a7fbdc3461ba58a) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoChipsCombobox with composable chip options, and add an `onOptionSelect` callback and a large input variant to EvoCombobox.

- [#1068](https://github.com/eBay/evo-web/pull/1068) [`3b01868`](https://github.com/eBay/evo-web/commit/3b0186855bc9da7d38ca96f2b13fb20d7894180b) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add `bar-chart-20`, `clock-20`, `condition-guarantee-16`, `condition-guarantee-24`, `discount-20`, `hand-swipe-24`, `inspect-20`, `live-raids-16`, `live-raids-24`, `megaphone-20`, `note-20`, `store-20`, `switch-camera-16`, `trophy-12`, and `wallet-20` icons. Update `store-24` and `store-filled-24` artwork.

## 0.4.9

### Patch Changes

- [#1055](https://github.com/eBay/evo-web/pull/1055) [`9bb8a65`](https://github.com/eBay/evo-web/commit/9bb8a658f2b04efb50bbabd36d51ac80279fd73e) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Remove `EvoSectionTitleInfo` from `EvoSectionTitle`

## 0.4.8

### Patch Changes

- [#984](https://github.com/eBay/evo-web/pull/984) [`e49124f`](https://github.com/eBay/evo-web/commit/e49124fcc16fb562f102b37ddbe2a425d1cb7371) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoTourtip component.

- [#974](https://github.com/eBay/evo-web/pull/974) [`a1a62f3`](https://github.com/eBay/evo-web/commit/a1a62f352e2f676182692f9e55ad90ebdd1650e5) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(accordion): wrap each header label in a configurable heading

- [#984](https://github.com/eBay/evo-web/pull/984) [`e49124f`](https://github.com/eBay/evo-web/commit/e49124fcc16fb562f102b37ddbe2a425d1cb7371) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoVideo component.

- [#984](https://github.com/eBay/evo-web/pull/984) [`e49124f`](https://github.com/eBay/evo-web/commit/e49124fcc16fb562f102b37ddbe2a425d1cb7371) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoFakeLink component.

- [#974](https://github.com/eBay/evo-web/pull/974) [`a1a62f3`](https://github.com/eBay/evo-web/commit/a1a62f352e2f676182692f9e55ad90ebdd1650e5) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(calendar): clarify previous and next month navigation labels

- [#980](https://github.com/eBay/evo-web/pull/980) [`f32c5d6`](https://github.com/eBay/evo-web/commit/f32c5d63cb2e10b342fabe9048adbce45a210016) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoImagePlaceholder component.

- [#972](https://github.com/eBay/evo-web/pull/972) [`fab432e`](https://github.com/eBay/evo-web/commit/fab432e690382dfb9c99b4ee91fb40aea5ed6334) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoNumberInput for React and unify number input value callbacks across React and Marko.

- [#973](https://github.com/eBay/evo-web/pull/973) [`948d6b8`](https://github.com/eBay/evo-web/commit/948d6b88f9b59568f735d332378c59160137469a) Thanks [@ArtBlue](https://github.com/ArtBlue)! - fix(skin): correct readonly textbox styling to match default

- [#984](https://github.com/eBay/evo-web/pull/984) [`e49124f`](https://github.com/eBay/evo-web/commit/e49124fcc16fb562f102b37ddbe2a425d1cb7371) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoSectionTitle component.

- [#984](https://github.com/eBay/evo-web/pull/984) [`e49124f`](https://github.com/eBay/evo-web/commit/e49124fcc16fb562f102b37ddbe2a425d1cb7371) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoSignal component.

- [#984](https://github.com/eBay/evo-web/pull/984) [`e49124f`](https://github.com/eBay/evo-web/commit/e49124fcc16fb562f102b37ddbe2a425d1cb7371) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoSkeleton components.

- [#984](https://github.com/eBay/evo-web/pull/984) [`e49124f`](https://github.com/eBay/evo-web/commit/e49124fcc16fb562f102b37ddbe2a425d1cb7371) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoStarRating component.

- [#990](https://github.com/eBay/evo-web/pull/990) [`479d692`](https://github.com/eBay/evo-web/commit/479d6922e74af03b65c9e9db15df14761c172284) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoStarRatingSelect component.

- [#984](https://github.com/eBay/evo-web/pull/984) [`e49124f`](https://github.com/eBay/evo-web/commit/e49124fcc16fb562f102b37ddbe2a425d1cb7371) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoSwitch component.

- [#984](https://github.com/eBay/evo-web/pull/984) [`e49124f`](https://github.com/eBay/evo-web/commit/e49124fcc16fb562f102b37ddbe2a425d1cb7371) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoToggleButton component.

## 0.4.7

### Patch Changes

- [#961](https://github.com/eBay/evo-web/pull/961) [`12d3548`](https://github.com/eBay/evo-web/commit/12d35488539dd00cc3c6273328e9c63ab60ea647) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Fix `confirmation-filled`, `attention-filled`, and `information-filled` icons rendering with a hardcoded color instead of `currentColor` when used outside of a notice component. The icon components no longer auto-apply an `icon--{status}-filled` color class; `inline-notice` and `section-notice` now cascade the status color onto their own icon via CSS instead (`section-notice`'s Marko component also now applies the `section-notice--{status}` root class needed for this, matching its React counterpart). `page-notice` already colored its status icon this way and is unaffected. Bare/standalone usage of these icons (outside any notice component) now correctly renders black via `currentColor`, matching Skin's own icon documentation.

## 0.4.6

### Patch Changes

- [#901](https://github.com/eBay/evo-web/pull/901) [`6a1f225`](https://github.com/eBay/evo-web/commit/6a1f225d6a450925779308bdc0e54c7ff539241e) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoTooltip component with an EvoButton host by default, and default EvoButton to `type="button"`. Evo Tooltip now uses one hover-and-focus trigger model in both experimental packages, so the `noHover` option is removed.

- [#950](https://github.com/eBay/evo-web/pull/950) [`bb369ab`](https://github.com/eBay/evo-web/commit/bb369abfee4fc9a38d2cb9b2f4937dfad7ad2eb6) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Improve generated API documentation across evo-react components.

- [#934](https://github.com/eBay/evo-web/pull/934) [`5e60a8d`](https://github.com/eBay/evo-web/commit/5e60a8d02205452e4d36646ceef96267d80f1585) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoProgressBarExpressive component.
  Add EvoProgressBar component.

- [#911](https://github.com/eBay/evo-web/pull/911) [`a8fc130`](https://github.com/eBay/evo-web/commit/a8fc1308318def9334d9a4be3a39f49821b16d51) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Introduce the React EvoCombobox filtering API with `filterMethod="auto"` as the default. The experimental component exposes automatic, application-managed, and input-independent filtering modes while keeping native browser autocomplete disabled.

- [#917](https://github.com/eBay/evo-web/pull/917) [`eadfe2c`](https://github.com/eBay/evo-web/commit/eadfe2c36b7a626cbc9b229277b5c41201a36442) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoProgressBar component

- [#908](https://github.com/eBay/evo-web/pull/908) [`0baf545`](https://github.com/eBay/evo-web/commit/0baf545da60540d6e2eb03e175a7004bdfe276ac) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add compound EvoDateInput and EvoDateRangeInputGroup components with child calendar popovers, and add read-only selection support to EvoCalendar.

- [#949](https://github.com/eBay/evo-web/pull/949) [`b0cf7db`](https://github.com/eBay/evo-web/commit/b0cf7dba933893713b1fc784c1cba9dc6ee87fc4) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Improve generated API documentation for EvoBadge, EvoButton, and EvoDialog.

- [#944](https://github.com/eBay/evo-web/pull/944) [`61fc03f`](https://github.com/eBay/evo-web/commit/61fc03f79a990e09899d11b52c7964b5d39844bd) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Deprecate `live-bag-thin-16`, `live-bag-16`, `live-bag-20`, `live-bag-24`, and `live-bag-filled-24`; use the equivalent `live-broadcast-*` icons instead. To stop live usage immediately without breaking existing consumers, the underlying artwork for these 5 icons has been swapped to match their `live-broadcast-*` counterparts — `EvoIconLiveBag16` (and its Marko/legacy equivalents) now render the broadcast icon under the existing name, with no code changes required. Consumers should still migrate to `live-broadcast-*` directly, since the deprecated names will be removed in a future major version.
  
  The 3 colored `live-bag-play-filled-*-colored` variants are untouched pending a follow-up decision (no `live-broadcast` colored equivalent currently exists).

## 0.4.5

### Patch Changes

- [#922](https://github.com/eBay/evo-web/pull/922) [`23e5199`](https://github.com/eBay/evo-web/commit/23e5199f9dbce608eb4c219901dd114321ade315) Thanks [@LuLaValva](https://github.com/LuLaValva)! - rebuild all packages with the updated toolchain (babel 8, typescript 6, vite 8, cssnano 9, storybook 10.6). Skin's dist CSS is re-minified with the same styles — selector lists are kept in expanded form (no :is() collapsing) and :dir() selectors are preserved rather than lowered to a :lang() approximation, so attribute-based RTL styling keeps working. evo-menu-button narrows its focus target with an instanceof check (behavior unchanged), and the @internal shim packages in ebayui-core expose their type declarations through their exports maps

## 0.4.4

### Patch Changes

- [#912](https://github.com/eBay/evo-web/pull/912) [`2f81318`](https://github.com/eBay/evo-web/commit/2f813186210bf27fdb4ce188d46c060dc7c10854) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Add `affirm-black` and `affirm-white` colored icons (12, 18, 24, 32).

## 0.4.3

### Patch Changes

- [#790](https://github.com/eBay/evo-web/pull/790) [`8ada1ec`](https://github.com/eBay/evo-web/commit/8ada1eca8cdfe976ed61f8234b5cf3644aab9386) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoFakeMenu component.

- [#897](https://github.com/eBay/evo-web/pull/897) [`a665f2d`](https://github.com/eBay/evo-web/commit/a665f2d32f247bd41388579786da33da7719dc22) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoInfotip component.

- [#787](https://github.com/eBay/evo-web/pull/787) [`772319c`](https://github.com/eBay/evo-web/commit/772319c7d076ceab10ed1202849bba95966f38e7) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoMenu to React and align its accessible naming API with Marko using `a11yText` and `a11yLabelId`.

- [#886](https://github.com/eBay/evo-web/pull/886) [`cc36a99`](https://github.com/eBay/evo-web/commit/cc36a990c8d843fe80710d3e5a353abd2cd40135) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoFakeTabs, rename EvoTabPanelList to EvoTabPanels, and align React and Marko fake-tab link and disabled behavior.

## 0.4.2

### Patch Changes

- [#874](https://github.com/eBay/evo-web/pull/874) [`550ff22`](https://github.com/eBay/evo-web/commit/550ff22b5f39121394f61edd3d6b7151028b3e05) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoCheckbox component.

- [#876](https://github.com/eBay/evo-web/pull/876) [`9c31d74`](https://github.com/eBay/evo-web/commit/9c31d7475ecb7ea70dac5934e96f4ce254ceaebb) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoEek component.

- [#864](https://github.com/eBay/evo-web/pull/864) [`7fa833b`](https://github.com/eBay/evo-web/commit/7fa833ba83d31ea15e43d992c464224b1b830aff) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoTabs component and align tab sizing.

- [#883](https://github.com/eBay/evo-web/pull/883) [`45e7bb9`](https://github.com/eBay/evo-web/commit/45e7bb9b5c3171fa6948353390e99fe20588e81d) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoFileInput component and rename evo-file-input @subheader to @description.

- [#875](https://github.com/eBay/evo-web/pull/875) [`ea5767d`](https://github.com/eBay/evo-web/commit/ea5767d782524ff33af6f81bca69b31ad09bd016) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoRadio component.

## 0.4.1

### Patch Changes

- [#789](https://github.com/eBay/evo-web/pull/789) [`bc49d12`](https://github.com/eBay/evo-web/commit/bc49d1201caa07138d5738ccc20c42bc7ef1dc1b) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoProgressSpinner component.

## 0.4.0

### Minor Changes

- [#793](https://github.com/eBay/evo-web/pull/793) [`497f472`](https://github.com/eBay/evo-web/commit/497f472d98df55d173dc0e5273c55215ddc3cd11) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Add `information-12`, `adjust-price-down-16`, `adjust-price-down-24`, `adjust-price-up-16`, and `adjust-price-up-24` icons.

### Patch Changes

- [#786](https://github.com/eBay/evo-web/pull/786) [`e11bebc`](https://github.com/eBay/evo-web/commit/e11bebcb891af65ae7e6e0b37f98822129628153) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoChip component.

- [#785](https://github.com/eBay/evo-web/pull/785) [`c68a7bf`](https://github.com/eBay/evo-web/commit/c68a7bf3d2ff1aa72e1504f828ffba7abc8e1505) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoDialog component.

- [#780](https://github.com/eBay/evo-web/pull/780) [`03865d2`](https://github.com/eBay/evo-web/commit/03865d2245c0220d7b52cfc0804bbb6cca98c664) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Expose component prop descriptions through generated TypeScript and Storybook documentation.

- [#784](https://github.com/eBay/evo-web/pull/784) [`e64bd94`](https://github.com/eBay/evo-web/commit/e64bd9480cdf3801d231eb4674f51df1e51c7e1a) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoCtaButton and CTA button modifier props.

- [#777](https://github.com/eBay/evo-web/pull/777) [`b899b82`](https://github.com/eBay/evo-web/commit/b899b82363b5c449398f1bbf4b0621043b4da2f3) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoInput and EvoTextarea components.

## 0.3.3

### Patch Changes

- [#773](https://github.com/eBay/evo-web/pull/773) [`d27e24c`](https://github.com/eBay/evo-web/commit/d27e24c33cc337e1283424494cdfdec4e6d12585) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoFilterChip component.

## 0.3.2

### Patch Changes

- [#758](https://github.com/eBay/evo-web/pull/758) [`1790c15`](https://github.com/eBay/evo-web/commit/1790c1574be5fe8117d499e12ee876846b0d09bd) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoCharacterCount and align its Marko API.

## 0.3.1

### Patch Changes

- [#753](https://github.com/eBay/evo-web/pull/753) [`d544e59`](https://github.com/eBay/evo-web/commit/d544e5924248f1875d226fc4c2f03bef07c8039d) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Icon updates

## 0.3.0

### Minor Changes

- [#739](https://github.com/eBay/evo-web/pull/739) [`3b4dc34`](https://github.com/eBay/evo-web/commit/3b4dc340aec8f16ba58194d2a9410ae8fa1a7c20) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Icon updates

## 0.2.1

### Patch Changes

- [#724](https://github.com/eBay/evo-web/pull/724) [`c7b322c`](https://github.com/eBay/evo-web/commit/c7b322c2f9856b30f64016b6f536e5f2931ffcf6) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoCalendar component.

## 0.2.0

### Minor Changes

- [#718](https://github.com/eBay/evo-web/pull/718) [`57d9fa1`](https://github.com/eBay/evo-web/commit/57d9fa102dff67c4dbd86950f60f2653a4ea2dc2) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Add new icons: bank-of-america, capital-one, chase, citi, td, usaa, wells-fargo (colored, 32/24/18/12), pay-by-bank-be/de/fr/uk (colored, 24), ship-and-safety (24/16), tire (24/16), gift (20), ai-mobile (24/20/16), ai-summary (24/20/16), fast-forward (16), rewind (16), battery-waste (48), markdown (24/20/16), stop (24/20/16), skull (24/16/12), reply-chat (24/16/12), link (20/16), pin (12), pin-filled (12), home (20/16), locker (64/24/16), bids (12), promotion (12), selling (12), wire-transfer (24/16).

  Update existing icons: ship-and-local (16), link (24), markdown (24/16).

  Closes #717 (sub-issues #543, #599, #680).

- [#714](https://github.com/eBay/evo-web/pull/714) [`ce92606`](https://github.com/eBay/evo-web/commit/ce92606c2dfb59285de8bbb9c99c832d35505ebb) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Deprecate `the-ebay-vault-24`, `the-ebay-vault-16`, `psa-16`, `psa-16-colored`, `psa-vault-16`, `psa-vault-16-colored`, `live-eye-16`, `live-eye-24`, `ebay-live-16`, `ebay-live-24` icons in favor of their renamed replacements.

## 0.1.0

### Minor Changes

- [#706](https://github.com/eBay/evo-web/pull/706) [`d17e5b8`](https://github.com/eBay/evo-web/commit/d17e5b83cf67eb06c46927a9ca29902d3814027d) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Add `pay-by-bank-uk-24-colored` icon; deprecate `bank-group-logo-24-colored` (use `pay-by-bank-uk-24-colored` instead).

- [#683](https://github.com/eBay/evo-web/pull/683) [`ce1cd0d`](https://github.com/eBay/evo-web/commit/ce1cd0dea5864ba29c0c8513e466e62cc31ee1a4) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Badge updates

## 0.0.9

### Patch Changes

- [#688](https://github.com/eBay/evo-web/pull/688) [`a1b4ffa`](https://github.com/eBay/evo-web/commit/a1b4ffa64aca759843f1da1a3f7be197f01193c4) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoCCD component.

- [#699](https://github.com/eBay/evo-web/pull/699) [`c6f9113`](https://github.com/eBay/evo-web/commit/c6f91132215ba3eb05d8c488210accfb271c63ba) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Fix test noise and flaky carousel scroll test.
  - `@evo-web/react`: Guard `EvoIcon`'s missing-provider `console.warn` with `process.env.NODE_ENV === 'development'` so it is silent in Vitest (`NODE_ENV=test`) without removing the warning from development builds.
  - `@ebay/ebayui-core`: Fix flaky `ebay-carousel` browser test — "when it is scrolled to the second slide" `beforeEach` was calling `waitForCarouselUpdate()` which resolved immediately from the init render's `move` event, before the 640 ms scroll debounce fired. Replaced with `vi.advanceTimersByTimeAsync(700)` to deterministically trigger the debounce and flush the resulting Marko re-render.

## 0.0.8

### Patch Changes

- [#687](https://github.com/eBay/evo-web/pull/687) [`5e336ce`](https://github.com/eBay/evo-web/commit/5e336cec181e098dab4c63c7b62df96259c509d5) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoConfirmDialog component.

## 0.0.7

### Patch Changes

- [#674](https://github.com/eBay/evo-web/pull/674) [`afb69ca`](https://github.com/eBay/evo-web/commit/afb69cad6d4b1f583fb5836612d1874a08e59b80) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add `EvoIconButton` component to `@evo-web/react`

- [#669](https://github.com/eBay/evo-web/pull/669) [`94c6de9`](https://github.com/eBay/evo-web/commit/94c6de9193eaf288fa6100e48c8fc7b50af3363c) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add `EvoAlertDialog` component.

## 0.0.6

### Patch Changes

- [#666](https://github.com/eBay/evo-web/pull/666) [`5e4ddfd`](https://github.com/eBay/evo-web/commit/5e4ddfd6bf17260311cc6c5c5c1cd3757b7e9c32) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add `EvoBadge` component migrated from `@ebay/ebayui-core-react/ebay-badge`

- [#653](https://github.com/eBay/evo-web/pull/653) [`bdccee5`](https://github.com/eBay/evo-web/commit/bdccee5101ffb11e483811d84bf8c9f08dad4992) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoAccordion with id-based controlled and uncontrolled composition APIs.

- [#662](https://github.com/eBay/evo-web/pull/662) [`c90d301`](https://github.com/eBay/evo-web/commit/c90d3016b43195bc3f4b24dc7de9cc3773d4d8e0) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add `EvoBreadcrumbs` component

- [#663](https://github.com/eBay/evo-web/pull/663) [`f255a07`](https://github.com/eBay/evo-web/commit/f255a07a45a4fc53d58960ba8dcbdc3c51fc4768) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add `as` prop to `EvoButton` anchor variant to support custom link components (e.g. React Router `Link`, Next.js `Link`). Only applies when `href` is provided.

- [#660](https://github.com/eBay/evo-web/pull/660) [`d501df1`](https://github.com/eBay/evo-web/commit/d501df1e4b0d882791b41849e037361788f7a809) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - feat(avatar): add EvoAvatar and EvoAvatarImage components

## 0.0.5

### Patch Changes

- [#640](https://github.com/eBay/evo-web/pull/640) [`6ed39ad`](https://github.com/eBay/evo-web/commit/6ed39ad0fa46c8b462cdaa98fade268347f2ebaa) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add evo-details component

- [#641](https://github.com/eBay/evo-web/pull/641) [`8289b4e`](https://github.com/eBay/evo-web/commit/8289b4e888584d586edb79589373868b47e79c71) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - switch to component-level subpath imports for tree-shaking; remove barrel export; rename src dirs and icon files to drop evo- prefix

## 0.0.4

### Patch Changes

- [#563](https://github.com/eBay/evo-web/pull/563) [`852b928`](https://github.com/eBay/evo-web/commit/852b9285c9092f0fb1d514892322d859848ba46e) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - feat(evo-react): add icon components

## 0.0.3

### Patch Changes

- [`9f81411`](https://github.com/eBay/evo-web/commit/9f81411c825c481e6c93ce0e62869f32dc8ba136) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - fix(evo-react): add .mjs extension to @ebay/skin/button import

## 0.0.2

### Patch Changes

- [`ad7b314`](https://github.com/eBay/evo-web/commit/ad7b3144745a7f1cb2fe4d0cbc2c884c4e5117bf) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - fix(evo-react): include dist folder in published package

## 0.0.1

### Patch Changes

- [#525](https://github.com/eBay/evo-web/pull/525) [`4b00ffc`](https://github.com/eBay/evo-web/commit/4b00ffcaf64291002926bb0f43526234f6315396) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - feat(evo-react): add EvoButton component

## Unreleased

Initial package setup
