---
"@evo-web/marko": minor
"@ebay/skin": minor
---

Date inputs edit dates as plain text, so selection, copy and paste work as in any textbox, and a range shows both dates in one field separated by an em dash, moving on to the end date once the start date is filled in. Clicking anywhere in the field's box focuses the nearer date. While typing, the rest of the format shows past the text, separators are added as each part is completed (a month of 2–9 or a day of 4–9 is complete at one digit), Backspace at the end removes a separator with the digit before it while elsewhere Backspace steps over separators and Delete stops at them, and phones show a numeric keypad. A date is read when its input commits (blur or Enter) from parts with any separators, in the locale's order or as an ISO date, then shown in the locale's format. Text that isn't a valid date stays visible and is marked invalid, but clears the value so an earlier date isn't submitted. `onInvalidDate` fires before Enter submits the form. Screen readers get the format as each input's description.

Breaking for `evo-date-input` and `evo-date-range-input`: `@input` is replaced by `floatingLabel` and `name` (`startName` and `endName` for a range), whose hidden inputs submit the `YYYY-MM-DD` value while the text inputs belong to no form yet still submit it on Enter and reset with it, and `id` goes on the (start) date's input so an outside `<label for>` can name it. The range adds `a11yStartText` and `a11yEndText` to name each date's input.
