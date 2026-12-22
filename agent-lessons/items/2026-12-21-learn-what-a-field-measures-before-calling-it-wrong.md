---
source: correction
disposition: open
---

# Before calling a value wrong, find out what the field measures

The agent called a version field in an external spec wrong because it didn't match the npm package version. The field actually recorded which design-system version each component implements, and the repo already stores that value in another file, where it matched. The user asked "Are these really the component versions?", and the claim had already gone into a reply and into a list of questions meant for teammates. A value that looks like another value (two version strings, two IDs, two names) is a proxy until you know what each one counts. Find where the repo records the same quantity, and compare against that, before reporting a mismatch.

Disposition: open, Arthur Khachatryan, raised 2026-12-21: decide whether this belongs as a line in CLAUDE.md under review of external documents, or stays here.
