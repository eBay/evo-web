---
source: observed-failure
disposition: open
---

# Check out files, not directories, from another branch

Copying one topic's Skin change into a stacked topic with `git checkout <branch> -- packages/skin` replaced the whole directory with that branch's version, deleting Skin stories that existed only on the stacked branch. It was caught only because the next commit's diff showed an unexpected deletion. Name the exact files (`git checkout <branch> -- <file>…`), or `git cherry-pick` the commit, and check `git diff --stat` for deletions before committing.

Disposition: open — maintainers, raised 2026-12-28
