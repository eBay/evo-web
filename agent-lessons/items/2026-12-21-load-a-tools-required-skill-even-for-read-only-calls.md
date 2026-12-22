---
source: observed-failure
disposition: open
---

# Load the skill a tool's description requires before calling it, even for read-only use

While scoping a component against its Figma design, the agent called `get_design_context` and `use_figma` without first loading `figma-design-to-code` and `figma-use`. Both tool descriptions mark that skill as mandatory before any call. The agent treated read-only inspection as exempt. No wrong result came from it this time, but the prerequisite exists to prevent failures the agent cannot predict, so the read-only intent does not justify skipping it.

Disposition: open, Arthur Khachatryan, raised 2026-12-21. The rule is mechanically checkable, so a PreToolUse hook that blocks these Figma tools until the matching skill has loaded may fit better than a CLAUDE.md line.
