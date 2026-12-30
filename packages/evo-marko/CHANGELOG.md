# @evo-web/marko

## 0.11.0

### Minor Changes

- [#1194](https://github.com/eBay/evo-web/pull/1194) [`e7448b8`](https://github.com/eBay/evo-web/commit/e7448b835e74d53a6526f8ef948d8d2430406ab9) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add `<evo-field>` and `<evo-fieldset>`. `<evo-field>` lays out a control, inline by default or as a block with `layout="block"`, with an `@label` and an `@description`. Its body receives `control`, the attributes to spread on the control (`id`, given as `controlId` or generated, `aria-describedby`, `required` and `disabled`), and `invalid`. `required` and `disabled` also mark the label. `@label`'s `position` is `"top"` (the default), `"start"` or `"end"`. An `@description` with `a11yErrorText` is an error: it shows an icon named by that text as well as color. A nested `@end` sits at the end of the description row, such as a character count. `invalid` is true when the description is an error. `<evo-fieldset>` groups controls under an `@legend`, described by its `@description`. `evo-input` now keeps an `aria-describedby` passed to it, alongside its prefix and postfix text.

### Patch Changes

- [#1221](https://github.com/eBay/evo-web/pull/1221) [`e6c2d7e`](https://github.com/eBay/evo-web/commit/e6c2d7e389519618614096cfe37ad776c731c374) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Calendars mark the user's today, in their own time zone: `evo-calendar`, `EvoCalendar`, `EvoDateInput` and `EbayCalendar` read today in UTC, so it was a day off in the evening in the Americas and in the morning in Asia. A server-rendered calendar now also switches to the user's today, and its month, once it loads in a browser in a different time zone, without a React hydration mismatch.
  
  `toLocalISO` in `@ebay/ebayui-core` and `@ebay/ui-core-react` no longer depends on the `en-CA` locale formatting dates as YYYY-MM-DD.

- [#1217](https://github.com/eBay/evo-web/pull/1217) [`1b23e36`](https://github.com/eBay/evo-web/commit/1b23e369bedf2f2ecabe82dda5a51aa858ccf531) Thanks [@LuLaValva](https://github.com/LuLaValva)! - `<evo-field>` draws floating labels: `<@label position="floating">` puts the label inside the control, raised once the control has focus or a value, using Skin's CSS so it is right before any JavaScript runs. `evo-textarea`, `evo-select` and `evo-combobox` remove `floatingLabel`, and `evo-textarea` removes `floatingLabelStatic` and `opaqueLabel`; wrap them in `<evo-field>` instead.
  
  A `div.floating-label` now fits its control unless the control is fluid, so a long label in a block field truncates inside the control instead of running past it.

- [#1215](https://github.com/eBay/evo-web/pull/1215) [`c165456`](https://github.com/eBay/evo-web/commit/c1654569df884fa7b8943d536b94197b9d663a4d) Thanks [@LuLaValva](https://github.com/LuLaValva)! - A floating label wraps a combobox the same way it wraps a textbox or select. A combobox with the `floating-label` class on itself is deprecated and still works until the next major version. The deprecated `floating-label__label--inline` now sits at the large offset inside a large control without needing `floating-label--large`.
  
  `ebay-textbox`, `ebay-select` and `ebay-combobox` in `@ebay/ebayui-core`, and `EbayTextbox`, `EbaySelect` and `EbayCombobox` in `@ebay/ui-core-react`, leave their floating labels to Skin's CSS and no longer depend on `makeup-floating-label`. A control with a floating label and no `placeholder` gets `" "`, so its label is in place before any JavaScript runs, and a select's empty option with text now shows that text under a floating label. Their comboboxes are now wrapped in the floating label like the textbox and select. `EbaySelect` sets `aria-invalid` on the select when `invalid` is set. `opaqueLabel` and `opaque-label` are deprecated, as a label over a textarea is opaque without them, and so are `onFloatingLabelInit` and `on-floating-label-init`, as floating labels no longer initialize; they still fire on mount and update. Both packages now need `@ebay/skin` 19.42.0 or later, which has the CSS they rely on.
  
  `@evo-web/marko` drops its unused `makeup-floating-label` dependency.

## 0.10.3

### Patch Changes

- [#1204](https://github.com/eBay/evo-web/pull/1204) [`4b4d0ee`](https://github.com/eBay/evo-web/commit/4b4d0ee055e3508e9dcb14aaaa299d0b24c09c39) Thanks [@ArtBlue](https://github.com/ArtBlue)! - The white Affirm payment icons (`affirm-white-12-colored`, `-18-colored`, `-24-colored`, `-32-colored`) show their dark outline again. Their background rectangle now sets `stroke-width="1"`, so it no longer inherits the `stroke-width: 0` that `svg.icon` sets.

- [#1204](https://github.com/eBay/evo-web/pull/1204) [`4b4d0ee`](https://github.com/eBay/evo-web/commit/4b4d0ee055e3508e9dcb14aaaa299d0b24c09c39) Thanks [@ArtBlue](https://github.com/ArtBlue)! - The five 48px icons (`battery-waste-48`, `coin-battery-48`, `european-conformity-48`, `no-children-zero-three-48`, `out-of-reach-48`) now render with the `icon--48` class, so Skin sizes them at 48px, matching `@ebay/ebayui-core`.

## 0.10.2

### Patch Changes

- [#1175](https://github.com/eBay/evo-web/pull/1175) [`0b8748d`](https://github.com/eBay/evo-web/commit/0b8748d80661a9554fab19aaae0bc60d0f49331c) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Colored icons now get `width` and `height` attributes from their symbol's `viewBox`, so their width follows their aspect ratio, as Skin documents for `icon--{size}-colored`. Previously they rendered 0px wide in Safari; in Chrome the icon looked right but sat in a 300px-wide box, which now shrinks to the icon's real width.
  
  In `@evo-web/react`, colored icons also use the `icon--{size}-colored` class instead of the square `icon--{size}`, so they change from a square box to their real width (a 24px Afterpay icon goes from 24px to 38px wide), and the `EvoVideo` play button goes from 64×32px to 64×64px, matching `@ebay/ebayui-core`.

## 0.10.1

### Patch Changes

- [#1172](https://github.com/eBay/evo-web/pull/1172) [`47d0ea1`](https://github.com/eBay/evo-web/commit/47d0ea1a3846108ac3405671796f482d4708636f) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Remove the internal `type` input from `evo-badge`/`EvoBadge` (and the `BadgeType` export from `@evo-web/react/badge`). The badge now accepts `role`, defaulting to `"img"`; pass `null` to render it without a role.

- [#1123](https://github.com/eBay/evo-web/pull/1123) [`3dec11d`](https://github.com/eBay/evo-web/commit/3dec11d852b39a0df42403e9264603c73603658c) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add disabled state styles to filter-chip (default, selected, anchor, expressive and menu). The hover, focus and pressed state layer no longer applies to disabled anchors (no `href`, or `aria-disabled="true"`) in any component. evo-marko and evo-react filter chips use `aria-pressed` instead of `aria-selected` for their selected state, matching Skin.

- [#1131](https://github.com/eBay/evo-web/pull/1131) [`63b4c13`](https://github.com/eBay/evo-web/commit/63b4c1352c8d4802ab4d68956ab115e548702cbd) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Date inputs and the calendar read date order, separators and the first day of the week from `Intl` instead of a bundled CLDR snapshot, and placeholders use the initials of the localized part names.

- [#1163](https://github.com/eBay/evo-web/pull/1163) [`8504dfd`](https://github.com/eBay/evo-web/commit/8504dfd9eed90eb8ed052af330d3dbc421bacc08) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - list: render the separator as `<li><hr></li>` instead of a bare `hr` inside the `ul`, which was invalid HTML and failed the axe `list` rule.

- [#1118](https://github.com/eBay/evo-web/pull/1118) [`72c0e06`](https://github.com/eBay/evo-web/commit/72c0e069c903189032df6b59cf774d353bc09da8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - fix(evo-menu): type each `<@group>` by its own `selected`, a value for a single selection or an array for several, so a group's `selected` can be bound (`selected:=value`) and its `selectedChange` receives the same kind of value.

- [#1150](https://github.com/eBay/evo-web/pull/1150) [`1126475`](https://github.com/eBay/evo-web/commit/11264751c561dfd6d2fbfcec15f0a6e929e46df2) Thanks [@LuLaValva](https://github.com/LuLaValva)! - number-input: render `<input type="text" inputmode="numeric" role="spinbutton">` with `aria-valuenow`/`aria-valuemin`/`aria-valuemax` instead of `type="number"` with `min`/`max`, so typed characters that aren't part of a whole number (such as a trailing period) are dropped. ArrowUp/ArrowDown still step the value. The input's DOM `value` is unchanged, but code that selects `input[type="number"]` or relies on native `min`/`max` validation needs updating.

- [#1118](https://github.com/eBay/evo-web/pull/1118) [`72c0e06`](https://github.com/eBay/evo-web/commit/72c0e069c903189032df6b59cf774d353bc09da8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Each component's types ship as `index.d.marko.ts` beside its template, in place of `index.d.marko`. A project type checking against them needs `@marko/language-tools` 2.9 or later (`@marko/type-check` 3.3 or later, or a current Marko VS Code extension); `@evo-web/marko`'s generic components (eg `evo-listbox-button`) also need marko 6.5 or later. The `marko` peer range rises to `^5.43.0` for `@ebay/ebayui-core` and `^5.43.0 || ^6.5.0` for `@evo-web/marko`, the first versions whose types these declarations name.

## 0.10.0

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

- [#1104](https://github.com/eBay/evo-web/pull/1104) [`ac018c5`](https://github.com/eBay/evo-web/commit/ac018c5eb879e83d1bb7ee7f464ab66afbc3cda8) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add `<evo-star-rating-select>`, migrated from ebayui-core's `<ebay-star-rating-select>`. `value` is now a number that binds with `value:=` (or `valueChange`), replacing `on-change`. The wrapped `on-focus` and `on-keydown` events are removed in favor of native handlers on the root. `a11yText` and `a11yStarText` are required with English defaults, the root is always a `radiogroup`, and a new `name` attribute sets the radios' form name.
  
  Skin's star rating select now fills the stars before the checked radio in CSS, so the rating is right before JavaScript runs. Where `:has()` is supported the checked radio decides the fill, and a `star-rating-select__control--filled` modifier after it is ignored. The modifier still works when no radio is checked and in browsers without `:has()`.

- [#1128](https://github.com/eBay/evo-web/pull/1128) [`c3f892b`](https://github.com/eBay/evo-web/commit/c3f892b4880a1d969708f8d3781d54e143a0e298) Thanks [@saiponnada](https://github.com/saiponnada)! - feat(icons): Add `hanger-20`, `rim-20`, and `trading-card-20` icons. Update `trading-card-16` artwork.

- [#1094](https://github.com/eBay/evo-web/pull/1094) [`f8470ef`](https://github.com/eBay/evo-web/commit/f8470efcc0cd2fb63d0d48a6e93341102910d7da) Thanks [@vinaycookscode](https://github.com/vinaycookscode)! - fix(infotip): remove `role="tooltip"` and `aria-labelledby` from the infotip overlay

- [#1111](https://github.com/eBay/evo-web/pull/1111) [`9febb02`](https://github.com/eBay/evo-web/commit/9febb02962b95a2af37f280170d48c36674797f5) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(tooltip): stop setting `aria-expanded` on the tooltip host

## 0.9.3

### Patch Changes

- [#1076](https://github.com/eBay/evo-web/pull/1076) [`3690578`](https://github.com/eBay/evo-web/commit/36905785fec740849b8a9a68d03324a66fef23ca) Thanks [@sebxt](https://github.com/sebxt)! - fix(date-textbox,date-input): reject typed days that do not exist in the month, such as 02/30/2024

## 0.9.2

### Patch Changes

- [#1068](https://github.com/eBay/evo-web/pull/1068) [`3b01868`](https://github.com/eBay/evo-web/commit/3b0186855bc9da7d38ca96f2b13fb20d7894180b) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add `bar-chart-20`, `clock-20`, `condition-guarantee-16`, `condition-guarantee-24`, `discount-20`, `hand-swipe-24`, `inspect-20`, `live-raids-16`, `live-raids-24`, `megaphone-20`, `note-20`, `store-20`, `switch-camera-16`, `trophy-12`, and `wallet-20` icons. Update `store-24` and `store-filled-24` artwork.

## 0.9.1

### Patch Changes

- [#1042](https://github.com/eBay/evo-web/pull/1042) [`5f74e44`](https://github.com/eBay/evo-web/commit/5f74e44855f498e214f92da25eda392983cbbef1) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add `<evo-flag>`, migrated from ebayui-core's `<ebay-flag>`

- [#1055](https://github.com/eBay/evo-web/pull/1055) [`9bb8a65`](https://github.com/eBay/evo-web/commit/9bb8a658f2b04efb50bbabd36d51ac80279fd73e) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add `<evo-section-title>`, migrated from ebayui-core's `<ebay-section-title>`, without an info slot. The title must now be provided with `<@title>`, and the `href` and `ctaText` attributes are replaced by a `<@cta>` attribute tag that renders an `<a>`.

## 0.9.0

### Minor Changes

- [#1033](https://github.com/eBay/evo-web/pull/1033) [`bbf9eff`](https://github.com/eBay/evo-web/commit/bbf9eff899a2ec961534e351706d16f7f60ff63d) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add `evo-date-input` and `evo-date-range-input`, the Marko 6 migration of `ebay-date-textbox`. The single component is split in two, matching the evo-react API: a controllable `value` (`YYYY-MM-DD`, or `{ from, to }` for the range), a controllable `open` popover state, `@input` (repeated for range fields) and `@calendar` attribute tags for customization, a required `a11yOpenPopoverText`, `onInvalidDate`, and locale-aware format-as-you-type masking in place of the old keyup separator behavior. `evo-input` now also returns `{ $control, $postfixButton }` element refs, like `evo-menu`'s returned root ref.

- [#1041](https://github.com/eBay/evo-web/pull/1041) [`a3c0ced`](https://github.com/eBay/evo-web/commit/a3c0ced14080afb64a3912f2a2ccab61ec8b9859) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add `evo-progress-bar-expressive`, migrated from `ebay-progress-bar-expressive`. `a11yText` is now required (English default `"Loading..."`), and `<@message>` accepts only its body and `duration`. When the user prefers reduced motion, each message now shows for 1.5 times its duration with no hidden fade phase, matching evo-react. The progress bar only references the message region with `aria-describedby` when messages exist.

### Patch Changes

- [#916](https://github.com/eBay/evo-web/pull/916) [`0f77259`](https://github.com/eBay/evo-web/commit/0f772591a346725c1dbedf11c44db155ceb5735f) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add `video`, a CSS shell and Marko component for an accessible video player built on a native `<video>` element with a composable `video__controls` bar, replacing the previous `shaka-player` based approach. DASH and HLS sources load their media engine on demand, with fallback across multiple `@source` entries. Includes poster, loading and error states; mute, volume, captions, fullscreen and report controls; controllable `playing`/`volume`/`muted`/`language` inputs with change callbacks; side-loaded `@track` captions; localizable `a11y*Text` labels that also gate their optional controls (captions, audio, volume slider, fullscreen, seek) plus a fully consumer-controlled `@report` icon button; `offscreen-pause`, autoplay coordination and `play-view="fullscreen"` behaviors; and an overlay `@nav` link variant. In `evo-select`, spread HTML input is now applied before explicit attributes so `disabled`, `id` and the `value` binding are no longer overridden by it.

- [#974](https://github.com/eBay/evo-web/pull/974) [`a1a62f3`](https://github.com/eBay/evo-web/commit/a1a62f352e2f676182692f9e55ad90ebdd1650e5) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(accordion): wrap each header label in a configurable heading

- [#969](https://github.com/eBay/evo-web/pull/969) [`ccd1607`](https://github.com/eBay/evo-web/commit/ccd1607915c780b0c15de60b35d10f0c2f5afc17) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add `<evo-chips-combobox>`, migrated from ebayui-core, and add an `invalid` prop to `<evo-combobox>`

- [#1040](https://github.com/eBay/evo-web/pull/1040) [`f83b863`](https://github.com/eBay/evo-web/commit/f83b863e4e72648df32b453b6b914f3b30286968) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add `evo-progress-bar`, the Marko 6 migration of `ebay-progress-bar`, matching the evo-react API: a required `a11yText` (default `"Progress"`, `null` only when another label is supplied) sets the accessible name, a `fluid` prop fills the container width, and `max` defaults to `100`. Unlike `ebay-progress-bar`, omitting `value` now renders an indeterminate progress bar instead of defaulting to `0`.

- [#916](https://github.com/eBay/evo-web/pull/916) [`0f77259`](https://github.com/eBay/evo-web/commit/0f772591a346725c1dbedf11c44db155ceb5735f) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Make `evo-video`'s `@source` attribute tag optional and guard the places that
  spread it, so a consumer building sources with `<for>` type-checks (a
  `<for>`-generated attribute tag is always `AttrTag<…> | undefined`) and a player
  with no sources reports "No video source provided" instead of throwing on the
  spread. Drop `src` from the input as well, since the component assigns the
  `<video>` element's `src` itself from the resolved `@source`. Also fix
  `isDashMedia` throwing `TypeError: Cannot use 'in' operator to search for
  'getTracksFor' in null` when a media engine is present but null.

- [#974](https://github.com/eBay/evo-web/pull/974) [`a1a62f3`](https://github.com/eBay/evo-web/commit/a1a62f352e2f676182692f9e55ad90ebdd1650e5) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(calendar): clarify previous and next month navigation labels

- [#972](https://github.com/eBay/evo-web/pull/972) [`fab432e`](https://github.com/eBay/evo-web/commit/fab432e690382dfb9c99b4ee91fb40aea5ed6334) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoNumberInput for React and unify number input value callbacks across React and Marko.

- [#973](https://github.com/eBay/evo-web/pull/973) [`948d6b8`](https://github.com/eBay/evo-web/commit/948d6b88f9b59568f735d332378c59160137469a) Thanks [@ArtBlue](https://github.com/ArtBlue)! - fix(skin): correct readonly textbox styling to match default

- [#989](https://github.com/eBay/evo-web/pull/989) [`dee2ef4`](https://github.com/eBay/evo-web/commit/dee2ef43e6ce3e17cef29fdc1a3b0b6848d82b7e) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - feat(star-rating): allow `a11yText={null}` when alternative accessibility information such as `aria-labelledby` is present

## 0.8.2

### Patch Changes

- [#961](https://github.com/eBay/evo-web/pull/961) [`12d3548`](https://github.com/eBay/evo-web/commit/12d35488539dd00cc3c6273328e9c63ab60ea647) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Fix `confirmation-filled`, `attention-filled`, and `information-filled` icons rendering with a hardcoded color instead of `currentColor` when used outside of a notice component. The icon components no longer auto-apply an `icon--{status}-filled` color class; `inline-notice` and `section-notice` now cascade the status color onto their own icon via CSS instead (`section-notice`'s Marko component also now applies the `section-notice--{status}` root class needed for this, matching its React counterpart). `page-notice` already colored its status icon this way and is unaffected. Bare/standalone usage of these icons (outside any notice component) now correctly renders black via `currentColor`, matching Skin's own icon documentation.

## 0.8.1

### Patch Changes

- [#901](https://github.com/eBay/evo-web/pull/901) [`6a1f225`](https://github.com/eBay/evo-web/commit/6a1f225d6a450925779308bdc0e54c7ff539241e) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoTooltip component with an EvoButton host by default, and default EvoButton to `type="button"`. Evo Tooltip now uses one hover-and-focus trigger model in both experimental packages, so the `noHover` option is removed.

- [#911](https://github.com/eBay/evo-web/pull/911) [`a8fc130`](https://github.com/eBay/evo-web/commit/a8fc1308318def9334d9a4be3a39f49821b16d51) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Align the experimental Marko EvoCombobox filtering API with the React implementation.
  
  - Replace `autocomplete` with `filterMethod`, defaulting to `"auto"`.
  - Remove the `sticky` option prop; it has no replacement.
  - Use `filterMethod="manual"` for application-filtered suggestions and `filterMethod="none"` for input-independent suggestions.
  - Keep native browser autocomplete disabled.

- [#944](https://github.com/eBay/evo-web/pull/944) [`61fc03f`](https://github.com/eBay/evo-web/commit/61fc03f79a990e09899d11b52c7964b5d39844bd) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Deprecate `live-bag-thin-16`, `live-bag-16`, `live-bag-20`, `live-bag-24`, and `live-bag-filled-24`; use the equivalent `live-broadcast-*` icons instead. To stop live usage immediately without breaking existing consumers, the underlying artwork for these 5 icons has been swapped to match their `live-broadcast-*` counterparts — `EvoIconLiveBag16` (and its Marko/legacy equivalents) now render the broadcast icon under the existing name, with no code changes required. Consumers should still migrate to `live-broadcast-*` directly, since the deprecated names will be removed in a future major version.
  
  The 3 colored `live-bag-play-filled-*-colored` variants are untouched pending a follow-up decision (no `live-broadcast` colored equivalent currently exists).

## 0.8.0

### Minor Changes

- [#899](https://github.com/eBay/evo-web/pull/899) [`739bfb7`](https://github.com/eBay/evo-web/commit/739bfb7fa861e5645d5c92707089ff4e89b6e6a3) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Support arbitrary media content in the card, alongside images.
  
  `ebay-card` gains a generic `@media` attribute tag which, when present, renders in place of `@image`, which is now optional.
  
  **Breaking:** `evo-card` replaces `@image` with `@media`, following the same shape as `@banner` in `evo-dialog`. It renders a `div.card__media` that takes the attributes you pass it, holding your own content when the tag has any and an `<img>` built from `src` and `alt` otherwise. Rename `<@image>` to `<@media>`; templates passing only `src` and `alt` need no other change, and any other `<img>` attributes now land on the wrapping `<div>` instead.
  
  Both cards also apply the `card__hero-image` class to the image they render, so it fills the media slot. Skin defines the image sizing, hover transform, and horizontal/full-hero overrides on that class.

### Patch Changes

- [#922](https://github.com/eBay/evo-web/pull/922) [`23e5199`](https://github.com/eBay/evo-web/commit/23e5199f9dbce608eb4c219901dd114321ade315) Thanks [@LuLaValva](https://github.com/LuLaValva)! - rebuild all packages with the updated toolchain (babel 8, typescript 6, vite 8, cssnano 9, storybook 10.6). Skin's dist CSS is re-minified with the same styles — selector lists are kept in expanded form (no :is() collapsing) and :dir() selectors are preserved rather than lowered to a :lang() approximation, so attribute-based RTL styling keeps working. evo-menu-button narrows its focus target with an instanceof check (behavior unchanged), and the @internal shim packages in ebayui-core expose their type declarations through their exports maps

## 0.7.1

### Patch Changes

- [#912](https://github.com/eBay/evo-web/pull/912) [`2f81318`](https://github.com/eBay/evo-web/commit/2f813186210bf27fdb4ce188d46c060dc7c10854) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Add `affirm-black` and `affirm-white` colored icons (12, 18, 24, 32).

- [#920](https://github.com/eBay/evo-web/pull/920) [`d46b5ed`](https://github.com/eBay/evo-web/commit/d46b5edbe422674881aeacd5e1dab048779cb161) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix keyboard accessibility of `evo-menu` and `evo-menu-button`. The menu button
  now moves focus into the menu when it is opened, and returns focus to the button when it is
  closed with Escape or by selecting an item. Menu items now activate on
  Enter/Space, support Home/End, and no longer respond to
  clicks while disabled. Fixes a roving tabindex bug that left no item focusable after arrow
  navigation when items had no explicit `value`.

## 0.7.0

### Minor Changes

- [#878](https://github.com/eBay/evo-web/pull/878) [`c24655f`](https://github.com/eBay/evo-web/commit/c24655f1a40c6df437b623245025875e8e389790) Thanks [@LuLaValva](https://github.com/LuLaValva)! - BREAKING: `<evo-menu>` / `<evo-menu-button>`: replace the `separator` attribute on `<@item>` with a new `<@group>` attribute tag. Each `<@group>` accepts its own `selected`/`selectedChange` and nested `<@item>` tags, and adjacent groups are divided by separators automatically. Top-level `<@item>` tags may be combined with `<@group>` tags and always render first, sharing the menu-level `selected`. `selected` (on the menu or a `<@group>`) now also accepts `null`, meaning single-select with nothing selected yet, whereas omitting `selected` means the items are not selectable.

### Patch Changes

- [#787](https://github.com/eBay/evo-web/pull/787) [`772319c`](https://github.com/eBay/evo-web/commit/772319c7d076ceab10ed1202849bba95966f38e7) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoMenu to React and align its accessible naming API with Marko using `a11yText` and `a11yLabelId`.

- [#886](https://github.com/eBay/evo-web/pull/886) [`cc36a99`](https://github.com/eBay/evo-web/commit/cc36a990c8d843fe80710d3e5a353abd2cd40135) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoFakeTabs, rename EvoTabPanelList to EvoTabPanels, and align React and Marko fake-tab link and disabled behavior.

- [#890](https://github.com/eBay/evo-web/pull/890) [`1d72e7a`](https://github.com/eBay/evo-web/commit/1d72e7a5bf09fc86b2f7a40c6ad0925ce82d636f) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Stop leaking controllable change handlers and nested attribute tags onto rendered DOM elements: `evo-filter-chip`, `evo-selection-chip` and `evo-toggle-button-group` no longer render `selectedChange`/`pressedChange`, `evo-tabs` no longer renders `panel` on each tab, and `evo-tooltip`, `evo-menu-button` and `evo-fake-menu-button` no longer render `open`/`openChange`.

- [#897](https://github.com/eBay/evo-web/pull/897) [`a665f2d`](https://github.com/eBay/evo-web/commit/a665f2d32f247bd41388579786da33da7719dc22) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Simplify EvoInfotip button and positioning behavior.

## 0.6.1

### Patch Changes

- [#864](https://github.com/eBay/evo-web/pull/864) [`7fa833b`](https://github.com/eBay/evo-web/commit/7fa833ba83d31ea15e43d992c464224b1b830aff) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoTabs component and align tab sizing.

- [#883](https://github.com/eBay/evo-web/pull/883) [`45e7bb9`](https://github.com/eBay/evo-web/commit/45e7bb9b5c3171fa6948353390e99fe20588e81d) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoFileInput component and rename evo-file-input @subheader to @description.

## 0.6.0

### Minor Changes

- [#793](https://github.com/eBay/evo-web/pull/793) [`497f472`](https://github.com/eBay/evo-web/commit/497f472d98df55d173dc0e5273c55215ddc3cd11) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Add `information-12`, `adjust-price-down-16`, `adjust-price-down-24`, `adjust-price-up-16`, and `adjust-price-up-24` icons.

### Patch Changes

- [#784](https://github.com/eBay/evo-web/pull/784) [`e64bd94`](https://github.com/eBay/evo-web/commit/e64bd9480cdf3801d231eb4674f51df1e51c7e1a) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoCtaButton and CTA button modifier props.

## 0.5.2

### Patch Changes

- [#758](https://github.com/eBay/evo-web/pull/758) [`1790c15`](https://github.com/eBay/evo-web/commit/1790c1574be5fe8117d499e12ee876846b0d09bd) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add EvoCharacterCount and align its Marko API.

## 0.5.1

### Patch Changes

- [#753](https://github.com/eBay/evo-web/pull/753) [`d544e59`](https://github.com/eBay/evo-web/commit/d544e5924248f1875d226fc4c2f03bef07c8039d) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Icon updates

## 0.5.0

### Minor Changes

- [#739](https://github.com/eBay/evo-web/pull/739) [`3b4dc34`](https://github.com/eBay/evo-web/commit/3b4dc340aec8f16ba58194d2a9410ae8fa1a7c20) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Icon updates

## 0.4.1

### Patch Changes

- [#724](https://github.com/eBay/evo-web/pull/724) [`c7b322c`](https://github.com/eBay/evo-web/commit/c7b322c2f9856b30f64016b6f536e5f2931ffcf6) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Align EvoCalendar navigation behavior.

## 0.4.0

### Minor Changes

- [#718](https://github.com/eBay/evo-web/pull/718) [`57d9fa1`](https://github.com/eBay/evo-web/commit/57d9fa102dff67c4dbd86950f60f2653a4ea2dc2) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Add new icons: bank-of-america, capital-one, chase, citi, td, usaa, wells-fargo (colored, 32/24/18/12), pay-by-bank-be/de/fr/uk (colored, 24), ship-and-safety (24/16), tire (24/16), gift (20), ai-mobile (24/20/16), ai-summary (24/20/16), fast-forward (16), rewind (16), battery-waste (48), markdown (24/20/16), stop (24/20/16), skull (24/16/12), reply-chat (24/16/12), link (20/16), pin (12), pin-filled (12), home (20/16), locker (64/24/16), bids (12), promotion (12), selling (12), wire-transfer (24/16).

  Update existing icons: ship-and-local (16), link (24), markdown (24/16).

  Closes #717 (sub-issues #543, #599, #680).

- [#714](https://github.com/eBay/evo-web/pull/714) [`ce92606`](https://github.com/eBay/evo-web/commit/ce92606c2dfb59285de8bbb9c99c832d35505ebb) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Deprecate `the-ebay-vault-24`, `the-ebay-vault-16`, `psa-16`, `psa-16-colored`, `psa-vault-16`, `psa-vault-16-colored`, `live-eye-16`, `live-eye-24`, `ebay-live-16`, `ebay-live-24` icons in favor of their renamed replacements.

### Patch Changes

- [#711](https://github.com/eBay/evo-web/pull/711) [`d24a1f7`](https://github.com/eBay/evo-web/commit/d24a1f756bccc78512a74583b08f97bac339039b) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Unify API naming

## 0.3.0

### Minor Changes

- [#706](https://github.com/eBay/evo-web/pull/706) [`d17e5b8`](https://github.com/eBay/evo-web/commit/d17e5b83cf67eb06c46927a9ca29902d3814027d) Thanks [@ArtBlue](https://github.com/ArtBlue)! - Add `pay-by-bank-uk-24-colored` icon; deprecate `bank-group-logo-24-colored` (use `pay-by-bank-uk-24-colored` instead).

- [#683](https://github.com/eBay/evo-web/pull/683) [`ce1cd0d`](https://github.com/eBay/evo-web/commit/ce1cd0dea5864ba29c0c8513e466e62cc31ee1a4) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Badge updates

### Patch Changes

- [#700](https://github.com/eBay/evo-web/pull/700) [`fc022cd`](https://github.com/eBay/evo-web/commit/fc022cd03e694e7fd6904cffc94d9bf0567d3d65) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(pagination): ability to configure heading level

- [#679](https://github.com/eBay/evo-web/pull/679) [`5909045`](https://github.com/eBay/evo-web/commit/5909045d251cb75d176cbbe8d04804141d5b58f6) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add evo-calendar component

## 0.2.3

### Patch Changes

- [#688](https://github.com/eBay/evo-web/pull/688) [`a1b4ffa`](https://github.com/eBay/evo-web/commit/a1b4ffa64aca759843f1da1a3f7be197f01193c4) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add `units` prop to `evo-ccd`.

- [#661](https://github.com/eBay/evo-web/pull/661) [`5b256cd`](https://github.com/eBay/evo-web/commit/5b256cd46790d08ccc478e34ba6e042e2932e6e8) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add evo-combobox

- [#686](https://github.com/eBay/evo-web/pull/686) [`0197ebe`](https://github.com/eBay/evo-web/commit/0197ebe4516d390e9d695f35be4cdd1d718d579c) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - feat(icon-button): use "has()" selector for badged use case

- [#684](https://github.com/eBay/evo-web/pull/684) [`9454b99`](https://github.com/eBay/evo-web/commit/9454b99f2256e5332990add467b6d3d838023b59) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix collapse behavior for menu button

## 0.2.2

### Patch Changes

- [#696](https://github.com/eBay/evo-web/pull/696) [`8bf5557`](https://github.com/eBay/evo-web/commit/8bf5557279495ebf4100ec43f42fe1cdd8e21089) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - fix(FakeMenuButton): remove usage of aria-haspopup

## 0.2.1

### Patch Changes

- [#692](https://github.com/eBay/evo-web/pull/692) [`9c0ecbb`](https://github.com/eBay/evo-web/commit/9c0ecbb4788875af8ff60156ddf04cb9469ecd89) Thanks [@saiponnada](https://github.com/saiponnada)! - fix(ccd): changed role figure to img

## 0.2.0

### Minor Changes

- [#639](https://github.com/eBay/evo-web/pull/639) [`c95ea4c`](https://github.com/eBay/evo-web/commit/c95ea4c77ab0e49f07aa6c08afee84bb3a37c224) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Follow naming convention for input tags

### Patch Changes

- [#676](https://github.com/eBay/evo-web/pull/676) [`f14e0cd`](https://github.com/eBay/evo-web/commit/f14e0cd406e1f442f3de608519cf00d51e776001) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add href to evo-button

## 0.1.14

### Patch Changes

- [#640](https://github.com/eBay/evo-web/pull/640) [`6ed39ad`](https://github.com/eBay/evo-web/commit/6ed39ad0fa46c8b462cdaa98fade268347f2ebaa) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Add leading attribute tag to evo-details

## 0.1.13

### Patch Changes

- [#630](https://github.com/eBay/evo-web/pull/630) [`ca0ad2a`](https://github.com/eBay/evo-web/commit/ca0ad2a8930c1c4bec2b925bb05701926c72d399) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add evo-chip component

- [#631](https://github.com/eBay/evo-web/pull/631) [`79efd8b`](https://github.com/eBay/evo-web/commit/79efd8b0e647cf63b8550161929354e0dddd6968) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add `<evo-toast-dialog>`

- [#633](https://github.com/eBay/evo-web/pull/633) [`30b11ec`](https://github.com/eBay/evo-web/commit/30b11ec7f8eea65f684254d6105fd83776a9c8d9) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add evo-star-rating component

## 0.1.12

### Patch Changes

- [#622](https://github.com/eBay/evo-web/pull/622) [`cac4333`](https://github.com/eBay/evo-web/commit/cac43337aae4966cbdbcf90ff97308c6ca9ead09) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Confirm & Alert Dialog

- [#580](https://github.com/eBay/evo-web/pull/580) [`ef749dc`](https://github.com/eBay/evo-web/commit/ef749dc00c798c2f4d750b7c3a066768dfea809f) Thanks [@dididy](https://github.com/dididy)! - replace aria-pressed with CSS class for menu button selected state

## 0.1.11

### Patch Changes

- [#608](https://github.com/eBay/evo-web/pull/608) [`0c668a2`](https://github.com/eBay/evo-web/commit/0c668a29b66c51593814c9ca730d903588d30e05) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add evo-fake-menu-button and evo-breadcrumbs

## 0.1.10

### Patch Changes

- [#534](https://github.com/eBay/evo-web/pull/534) [`c1cbf80`](https://github.com/eBay/evo-web/commit/c1cbf80f25bcdc055397851b5ec55850fff17c55) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Clean up and align APIs

- [#596](https://github.com/eBay/evo-web/pull/596) [`75f3558`](https://github.com/eBay/evo-web/commit/75f3558cab526bc5de95437ec15d2a30b391d2f8) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add evo-dialog component

## 0.1.9

### Patch Changes

- [#460](https://github.com/eBay/evo-web/pull/460) [`cc5f867`](https://github.com/eBay/evo-web/commit/cc5f86734f69d215e491fc00cb481645805c7ce7) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Refactor evo-card

- [#490](https://github.com/eBay/evo-web/pull/490) [`b878a51`](https://github.com/eBay/evo-web/commit/b878a514ae2ff37c859317ce4b287f711c1ac694) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add tooltip, tourtip, and infotip

- [#492](https://github.com/eBay/evo-web/pull/492) [`77d5f15`](https://github.com/eBay/evo-web/commit/77d5f156d76075890c9e22936ab28e44654bb4d7) Thanks [@agliga](https://github.com/agliga)! - fix(accordion): added a delay in animation to trigger only when component is interacted

## 0.1.8

### Patch Changes

- [#479](https://github.com/eBay/evo-web/pull/479) [`41e8def`](https://github.com/eBay/evo-web/commit/41e8def3fd140beaa02f79e890ecf907a7ff5ddc) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Simplify icon code

- [#478](https://github.com/eBay/evo-web/pull/478) [`3e0b0d9`](https://github.com/eBay/evo-web/commit/3e0b0d9de6274213af2039f02dd77702ca802392) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix types for change handlers

## 0.1.7

### Patch Changes

- [#476](https://github.com/eBay/evo-web/pull/476) [`7e89e71`](https://github.com/eBay/evo-web/commit/7e89e71c7f08dd781aa9f2b7615d1b85163223c3) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Simplify marko.json patterns

## 0.1.6

### Patch Changes

- [#472](https://github.com/eBay/evo-web/pull/472) [`6039fc4`](https://github.com/eBay/evo-web/commit/6039fc46ef27c9f489ca8a277b2b53f8081337b7) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add release script

## 0.1.5

### Patch Changes

- [#470](https://github.com/eBay/evo-web/pull/470) [`cafad45`](https://github.com/eBay/evo-web/commit/cafad45f692c7240ab1642461e45040812dae3e9) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Build evo-marko for publishing

## 0.1.4

### Patch Changes

- [#455](https://github.com/eBay/evo-web/pull/455) [`6c668d8`](https://github.com/eBay/evo-web/commit/6c668d80a148c9cd9f6d08752b985a3dbccebdf5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Initial release version

## 0.1.3

### Patch Changes

- [#413](https://github.com/eBay/evo-web/pull/413) [`df550f5`](https://github.com/eBay/evo-web/commit/df550f5f7d009511f37c4764d1981ca2959d77fa) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - fix(avatar): add alt="" to img for accessibility

  Fixed accessibility issue where avatar images were announced twice by assistive technologies. The img element inside role="img" containers now has alt="" to prevent double announcement.

## 0.1.2

### Patch Changes

- [#338](https://github.com/eBay/evo-web/pull/338) [`a709e97`](https://github.com/eBay/evo-web/commit/a709e974375aae17b25ff50698c2efbaa2106868) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Use new DS tokens

## 0.1.1

### Patch Changes

- [#315](https://github.com/eBay/evo-web/pull/315) [`f64a6a3`](https://github.com/eBay/evo-web/commit/f64a6a36b16e321d80619f6cc157f5fdcba1c864) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - fix(filter-chip): pass href and disabled to the container

## 0.1.0

### Minor Changes

- [`6775e83`](https://github.com/eBay/evo-web/commit/6775e83876884db6b38424b3a3197679dfff9a81) Thanks [@agliga](https://github.com/agliga)! - feat(icons): added new icons (#229)
