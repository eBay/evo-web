# 12. Date Input Text Entry

**Date:** 2026-11-30

## Status

Accepted

## Context

Typed dates in `evo-date-field` and `evo-date-range-field` must follow the component's `locale`, submit as ISO (`YYYY-MM-DD`) and be accessible. We also want to use the platform, because we have to maintain any native behavior we replace.

## Options

|                    | 1. Native        | 2. Plain             | 3. Enhanced          | 4. Segmented    |
| :----------------- | :--------------- | :------------------- | :------------------- | :-------------- |
| **Locale**         | ❌ Browser or OS | ✅ Ours              | ✅ Ours              | ✅ Ours         |
| **Format hint**    | ✅ Stays         | ❌ Disappears        | ✅ Stays             | ✅ Stays        |
| **Typing help**    | ✅ Built in      | ❌ None              | ✅ Separators        | ✅ Next part    |
| **Copy and paste** | ❌ Neither       | ✅ Whole date        | ✅ Whole date        | ❌ One part     |
| **ISO form value** | ✅ Built in      | ⚠️ Hidden input      | ⚠️ Hidden input      | ⚠️ Hidden input |
| **Screen readers** | Spinbuttons      | Textbox, placeholder | Textbox, description | Spinbuttons     |
| **Custom code**    | ✅ Least         | ✅ Little            | ⚠️ Some              | ❌ Most         |

Screen readers are unrated because neither model is clearly better: spinbuttons split the date, while a textbox keeps it whole.

### 1. Native date input

`<input type="date">` is a series of spinbuttons, but it ignores our `locale`, has limited styling, and its picker competes with our calendar.

### 2. Plain textbox

A standard textbox follows our locale, but its format is a placeholder, so it isn't visible after typing. Users also type every separator, unlike in `ebay-date-textbox`.

### 3. Enhanced textbox

This fills those gaps with automatic separators and keeps the format visible as the field's description. It's still a textbox, and screen readers say the format after its label.

### 4. Segmented field

[#1136](https://github.com/eBay/evo-web/pull/1136) instead rebuilds the native spinbuttons in our locale, as React Aria does, with custom focus, arrow keys and deletion.

## Decision

Use the enhanced textbox. It follows our locale and helps more than a plain textbox, with less custom code than the segmented field. It's also the most future-proof of the options that follow our locale: we benefit from browser improvements without any work, and if our typing help stops working, it's still a textbox.

- **Typing:** Marko's built-in input masking adds separators and keeps deletions from merging parts. We left out Up/Down stepping because of its edge cases.
- **Ranges:** Two fields side by side, each with its own label, as in `ebay-date-textbox`. A fieldset groups them under an optional legend, with one shared description. Focus doesn't move to the end date when the start date is complete: that surprised screen reader and magnification users, and sent anyone correcting a typo back to the start.
- **Forms:** Hidden inputs submit ISO dates, and the text inputs have no name. As in any textbox, `change` fires before Enter submits, and invalid text doesn't block the form. It stays visible but clears the value, so an old date is never submitted.
- **Format and errors:** The format is the field's description, so it stays visible and is announced after the label. An error description replaces it and marks the field invalid. The field never marks itself invalid without one: it fires `onInvalidDate`, and the page shows the error.

## Consequences

- Input masking and a stronger title/placeholder leaves room for error where native textboxes don't
- Segments cannot be edited individually like they can in native `<input type="date">`. Instead the field is a normal textbox
