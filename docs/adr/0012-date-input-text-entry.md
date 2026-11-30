# 12. Date Input Text Entry

**Date:** 2026-11-30

## Status

Proposed

## Context

`evo-date-input` and `evo-date-range-input` pair typed dates with a calendar. How the typing works has to balance four needs:

- **Locale.** Part order and separators follow the component's `locale`, which can differ from the browser's language.
- **Forms.** Forms submit ISO dates (`YYYY-MM-DD`), whatever the user sees.
- **Accessibility.** Dates can be entered by keyboard and screen reader, with a name, format and error state that are announced.
- **Use the platform.** Every native behavior we replace is one we have to rebuild and test across browsers and assistive technology.

## Options

### 1. Native date input

`<input type="date">` gives us part editing, accessibility semantics and ISO values. However, it picks the display format from browser or OS settings and ignores `locale`. Its styling is limited, and its own picker competes with our calendar.

### 2. Plain textbox

A textbox with a format placeholder keeps selection, undo, copy and paste native. However, the format disappears at the first keystroke and users type every separator. A prototype was noticeably harder to use than `ebay-date-textbox`, which adds separators.

### 3. Enhanced textbox

This is option 2 plus separators added while typing and a visual format hint that stays visible. Text is parsed on commit. Editing stays mostly native, but the typing help is custom.

### 4. Segmented field

In [#1136](https://github.com/eBay/evo-web/pull/1136), each part is its own spinbutton, as in React Aria. Typing is guided and each part is named. However, selection and copy and paste don't span the whole date, and focus, arrow keys and deletion are custom. Screen reader output needed care: VoiceOver read empty parts as "-9.1%" with min and max values, and as "0" without them.

### Comparison

|                    | Native           | Plain                     | Enhanced        | Segmented          |
| :----------------- | :--------------- | :------------------------ | :-------------- | :----------------- |
| **Locale**         | ❌ Browser or OS | ✅ Ours                   | ✅ Ours         | ✅ Ours            |
| **Format hint**    | ✅ Stays         | ❌ Disappears             | ✅ Stays        | ✅ Stays           |
| **Typing help**    | ✅ Built in      | ❌ None                   | ✅ Separators   | ✅ Next part       |
| **Copy and paste** | ❔ Not tested    | ✅ Whole date             | ✅ Whole date   | ❌ One part        |
| **ISO form value** | ✅ Built in      | ⚠️ Hidden input           | ⚠️ Hidden input | ⚠️ Hidden input    |
| **Screen readers** | ❔ Not tested    | ⚠️ No format after typing | ❔ Not tested   | ⚠️ Empty reads "0" |
| **Custom code**    | ✅ Least         | ✅ Little                 | ⚠️ Some         | ❌ Most            |

Only the segmented field has been checked with a screen reader (VoiceOver).

## Decision

Use option 3. Option 1 can't meet the locale requirement, and option 2 gives too little help.

Option 4 needs the most custom code and is the least future-proof. It replaces native editing, so we would have to keep its replacement working as browsers and assistive technology change. Option 3 builds on a text input that improves with them, and its typing help can be removed if the platform provides its own.

- **Add help only where it earns its cost.** We removed Up/Down stepping because it brought its own edge cases. Deleting next to a separator is customized because the native result either seemed to do nothing or merged two parts.
- **A range is two textboxes that look like one field.** Each has its own accessible name, inside a group named by the label. Typing a full start date moves focus to the end date.
- **Hidden inputs own the form value.** They hold the ISO dates. Text that isn't a valid date stays visible and is marked invalid, but it clears the component's value and the hidden input, so an earlier date is never submitted in its place. The textboxes belong to no form, so the field forwards Enter and form resets. A nested `<form>` can't do this because HTML doesn't allow one.

## Consequences

- Screen readers get ordinary textboxes instead of a spinbutton per part. The visible format hint is hidden from them, and they can't rely on the placeholder once there's text, so each textbox also has the format as its accessible description. Screen reader testing is still needed, including how the format's letters are read.
- Leaving the form means we maintain Enter and reset handling, and native validation doesn't cover the textboxes. A form with an invalid date still submits, with an empty value, so apps and servers must handle that.
- We maintain the typing help. It uses the deprecated `document.execCommand` to keep its edits undoable. Automatic separators also get in the way of typing an ISO date by hand, though pasting one works.
