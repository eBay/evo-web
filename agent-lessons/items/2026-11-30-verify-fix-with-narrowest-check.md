---
source: observed-failure
disposition: open
---

# Verify a fix with the narrowest check that reproduces the failure before rerunning the full build

During the pnpm migration, two packages failed type-checking with TS2883. I added the missing packages to the root devDependencies and reran the whole `pnpm run build`, which takes several minutes, only to hit the same error. Running `tsc --noEmit` or `mtc` in the one package showed the same thing in seconds. Iterate on a failure with the command that reproduces it, and run the full build once at the end.

Disposition: open — repo maintainers, raised 2026-11-30 (could become a line in `evo-safe-coding`)
