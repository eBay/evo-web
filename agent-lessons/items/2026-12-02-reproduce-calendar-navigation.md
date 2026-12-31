---
source: observed-failure
disposition: declined
---

# Reproduce reported UI behavior before asserting it

I inferred double-view navigation behavior from the state update code and told the user forward and backward both moved one month. The live preview showed forward navigation moved two months because event bubbling invoked the action twice after rerender detached the clicked button. When a user reports runtime behavior that conflicts with source inspection, reproduce it in the running UI before stating what it does.

Disposition: declined, because this prototype task does not warrant changing shared agent guidance; the correction is retained here for review.
