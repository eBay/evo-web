---
type: dx
impact: med
effort: low
site: .github/workflows/preview-deploy.yml › "Wait for GitHub Pages deployment"
---

# Stop posting "PR Preview Deployed" when GitHub Pages fails

The wait step polls only `/deployments?sha=<gh-pages sha>`, and after 5 minutes with no deployment recorded it posts the preview link anyway. Pages can record that deployment late and then fail it, and the legacy `/pages/builds` entry for the same commit may already say `errored`. The PR then shows a fresh "PR Preview Deployed" comment while the site still serves the previous preview, so reviewers judge stale code. Check `/pages/builds` for the commit as well, keep waiting until the deployment reaches a final state, and on timeout or failure post a "preview not published" comment instead of the link.

Check: `gh run view 47877661848 --repo eBay/evo-web --log | grep "did not confirm"` shows the timeout, and `gh api repos/eBay/evo-web/pages/builds --jq '.[] | select(.commit | startswith("c755da45b19")) | .status'` shows `errored` for the same `gh-pages` commit.
