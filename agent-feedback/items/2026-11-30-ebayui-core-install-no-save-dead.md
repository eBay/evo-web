---
type: cleanup
impact: low
effort: low
site: packages/ebayui-core/scripts/install-no-save.js
---

# Delete the unused ebayui-core install-no-save script

`install-no-save.js` runs `npm i <args>` and then restores `package.json` and `package-lock.json`. Nothing references it, and after the pnpm migration the package has no `package-lock.json`, so running it would throw on the read. Delete it.

Check: `grep -rn install-no-save --exclude-dir=node_modules .` returns only the file itself
