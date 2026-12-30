---
type: dx
impact: med
effort: low
site: packages/evo-react/src/{alert-dialog,confirm-dialog,dialog}/test/test.browser.tsx › "given an uncontrolled dialog"
---

# Stop the evo-react dialog browser tests from timing out during the pre-push build

The uncontrolled-dialog tests in `alert-dialog`, `confirm-dialog` and `dialog` failed the pre-push `npm run build` four times in one day on branches that don't touch evo-react, with "Cannot find element with locator: page.getByRole('dialog')" or "expect.poll() function didn't resolve in time". Run alone, all 81 tests pass every time; they fail only when the whole monorepo builds in parallel, and more often with a dev server running. Wait on the dialog's open state with a longer or explicit timeout instead of the default matcher timeout, or run evo-react's browser tests with less parallelism in `build`.

Check: with a Storybook dev server running, run `npm run build` from the repo root a few times; one of these tests usually fails.
