# 12. Date Input Text Entry

**Date:** 2026-11-30

## Status

Proposed

## Context

Typed dates in `evo-date-input` and `evo-date-range-input` must follow the component's `locale`, submit as ISO (`YYYY-MM-DD`) and be accessible. We also want to use the platform, because we have to maintain any native behavior we replace.

## Options

|                    | 1. Native        | 2. Plain             | 3. Enhanced          | 4. Segmented    |
| :----------------- | :--------------- | :------------------- | :------------------- | :-------------- |
| **Locale**         | ❌ Browser or OS | ✅ Ours              | ✅ Ours              | ✅ Ours         |
| **Format hint**    | ✅ Stays         | ❌ Disappears        | ✅ Stays             | ✅ Stays        |
| **Typing help**    | ✅ Built in      | ❌ None              | ✅ Separators        | ✅ Next part    |
| **Copy and paste** | ❔ Not tested    | ✅ Whole date        | ✅ Whole date        | ❌ One part     |
| **ISO form value** | ✅ Built in      | ⚠️ Hidden input      | ⚠️ Hidden input      | ⚠️ Hidden input |
| **Screen readers** | Spinbuttons      | Textbox, placeholder | Textbox, description | Spinbuttons     |
| **Custom code**    | ✅ Least         | ✅ Little            | ⚠️ Some              | ❌ Most         |

Screen readers are unrated because neither model is clearly better: spinbuttons split the date, while a textbox keeps it whole.

### 1. Native date input

`<input type="date">` is a series of spinbuttons, but it ignores our `locale`, has limited styling, and its picker competes with our calendar.

### 2. Plain textbox

A standard textbox follows our locale, but its format is a placeholder, so it isn't visible after typing. Users also type every separator, unlike in `ebay-date-textbox`.

### 3. Enhanced textbox

This fills those gaps with automatic separators and a lasting visual hint. It's still a textbox, but screen readers also say the format after the floating label.

### 4. Segmented field

[#1136](https://github.com/eBay/evo-web/pull/1136) instead rebuilds the native spinbuttons in our locale, as React Aria does, with custom focus, arrow keys and deletion. VoiceOver read empty parts as "-9.1%" until we removed their min and max values. It now reads "0".

## Decision

Use the enhanced textbox. It follows our locale and helps more than a plain textbox, with less custom code than the segmented field. It's also more future-proof: text inputs improve with browsers and assistive technology, and we can remove our typing help if the platform adds its own.

- **Typing:** We customize deletion around separators so parts don't merge. We left out Up/Down stepping because of its edge cases.
- **Ranges:** Two textboxes look like one field.
- **Forms:** Only the hidden ISO inputs belong to the form. The field forwards Enter and resets, since forms can't be nested. Invalid text stays visible but clears the value, so an old date is never submitted.
- **Screen readers:** The format is each textbox's description, as the visual hint is hidden.

## Consequences

- Screen reader testing is still needed.
- Apps must handle the empty value that an invalid date submits.
- We maintain the typing help and form forwarding. Undo relies on the deprecated `document.execCommand`.
- Automatic separators break ISO dates typed by hand, but pasted ones work.
