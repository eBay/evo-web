---
source: correction
disposition: open
---

# Before calling markup a bug, check whether Skin CSS styles that exact state

While reviewing PR #1141, the agent reported `<a class="navigation-menu__item">Summary</a>` in the Skin Menus story as a keyboard-access bug, because the anchor has no `href`. Arthur corrected it: "We use links without href as 'disabled' links." Skin styles that state on purpose with `a.navigation-menu__item:not([href])` in `navigation-menu.scss`, with matching `:not([href])` rules in `link.scss` and `global.scss`, and the standalone Navigation Menu has a `linksDisabled` story built the same way. A grep for `:not([href])` would have caught it before the finding reached the user, who then had to spend a review round correcting it.

Disposition: open, Arthur Khachatryan, raised 2026-12-02. A possible fix is a line in the review guidance: before reporting a missing attribute as a defect, grep the module's SCSS for a selector that targets its absence.
