---
source: self-correction
disposition: open
---

# Remove stale tests one at a time, not their enclosing block

Moving `ebayui-core-react`'s floating labels to CSS left tests asserting JavaScript-toggled classes. I deleted the `describe` around two of them and swapped in new tests, which also deleted an unrelated `onBlur` test in the same block. I noticed it in the diff and restored it before committing.

Disposition: open, raised 2026-12-28. Candidate: decline as covered by reviewing the diff, or add a line to delete only the `it` blocks that are stale and read the diff of any test file before committing.
