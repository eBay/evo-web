---
source: observed-failure
disposition: declined
---

# Test Storybook prototypes after changing controls, not only on first load

The Date Textbox V2 and Calendar V2 prototypes attached their behavior in `play`, and I verified them only by loading each story URL fresh. Storybook re-renders a story when a control changes but does not rerun `play`, so the user saw static markup with no calendar after switching to range mode. When a story has controls and attaches behavior after render, change a control in the full Storybook UI and test again before reporting it works.

Disposition: declined, because this prototype-only pattern is not used by other Skin stories; the correction is retained here for review.
