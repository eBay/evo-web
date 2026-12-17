---
source: observed-failure
disposition: open
---

# A scripted browser check must report a failed action, never swallow it

While checking whether the PR #1141 docs-site menus worked, the first Playwright script wrapped each trigger click in `.catch(() => {})` and waited only 500ms after load. It reported that none of the 17 Menu Button demos opened, and I told Arthur so as a finding. A direct click a minute later opened the first menu, and a rerun that surfaced click errors and waited 1.5s showed all 17 working. The swallowed result cost two extra test runs and a wrong claim that had to be retracted in the same conversation.

Disposition: open, Arthur Khachatryan, raised 2026-12-02. A possible fix is a line in the testing guidance: a check script records each action's error next to its result, and a negative result is confirmed with one direct, unscripted action before it is reported.
