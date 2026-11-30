# 12. Date Input Text Entry

**Date:** 2026-11-30

## Status

Proposed

## Context

Typed dates in `evo-date-input` and `evo-date-range-input` must follow the component's `locale`, submit as ISO (`YYYY-MM-DD`) and be accessible. We also want to use the platform, because we have to maintain any native behavior we replace.

## Options

|                    | 1. Native        | 2. Plain                  | 3. Enhanced     | 4. Segmented       |
| :----------------- | :--------------- | :------------------------ | :-------------- | :----------------- |
| **Locale**         | ❌ Browser or OS | ✅ Ours                   | ✅ Ours         | ✅ Ours            |
| **Format hint**    | ✅ Stays         | ❌ Disappears             | ✅ Stays        | ✅ Stays           |
| **Typing help**    | ✅ Built in      | ❌ None                   | ✅ Separators   | ✅ Next part       |
| **Copy and paste** | ❔ Not tested    | ✅ Whole date             | ✅ Whole date   | ❌ One part        |
| **ISO form value** | ✅ Built in      | ⚠️ Hidden input           | ⚠️ Hidden input | ⚠️ Hidden input    |
| **Screen readers** | ❔ Not tested    | ⚠️ No format after typing | ❔ Not tested   | ⚠️ Empty reads "0" |
| **Custom code**    | ✅ Least         | ✅ Little                 | ⚠️ Some         | ❌ Most            |

### 1. Native date input

`<input type="date">` has limited styling, and its picker competes with our calendar.

### 2. Plain textbox

A textbox with a format placeholder. Users type every separator, which was harder in a prototype than `ebay-date-textbox`.

### 3. Enhanced textbox

A plain textbox that adds separators and keeps a visual format hint past the typed text.

### 4. Segmented field

One spinbutton per part, as in React Aria ([#1136](https://github.com/eBay/evo-web/pull/1136)). Focus, arrow keys and deletion are custom. In VoiceOver, empty parts read "-9.1%" until we removed their min and max values.

## Decision

Use the enhanced textbox. The native input can't follow `locale`, and the plain textbox gives too little help. The segmented field needs the most custom code and is the least future-proof. A text input improves with browsers and assistive technology, and we can remove our typing help if the platform adds its own.

- **Typing:** We customize deletion around separators so parts don't merge. We left out Up/Down stepping because of its edge cases.
- **Ranges:** Two textboxes look like one field.
- **Forms:** Only the hidden ISO inputs belong to the form. The field forwards Enter and resets, since forms can't be nested. Invalid text stays visible but clears the value, so an old date is never submitted.
- **Screen readers:** The visual hint is hidden from them, so each textbox has the format as its description.

## Consequences

- The enhanced textbox still needs screen reader testing.
- Forms with an invalid date still submit, with an empty value that apps must handle.
- We maintain the typing help and form forwarding. Undo relies on the deprecated `document.execCommand`.
- Automatic separators break ISO dates typed by hand, but pasted ones work.
