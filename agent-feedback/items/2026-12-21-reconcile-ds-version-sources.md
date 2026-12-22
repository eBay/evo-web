---
type: cleanup
impact: med
effort: low
site: packages/ebayui-core/ds-versions.json › button
---

# Keep one source for each component's design-system version

Two files record which design-system version a component implements, and they disagree. `packages/ebayui-core/ds-versions.json` has `"button": "1.1.0"`, and `scripts/add-ds-version.js` stamps that into the README header ("DS v1.1.0"). `src/data/component-metadata.json` has `ds-component.version: "1.6"` for button, and the site reads that one. evo-marko READMEs carry the same header, but evo-marko's `build:readme` runs `node scripts/add-ds-version`, and `packages/evo-marko/scripts/` has no such script and the package has no `ds-versions.json`, so those headers can't be regenerated. Pick one source, generate the other from it, and fix or remove evo-marko's `build:readme`. Checked: ebayui-core, evo-marko and the site metadata. Not checked: evo-react (its button README has no DS header), ebayui-core-react.

Check: `grep -n '"button"' packages/ebayui-core/ds-versions.json; grep -n -A4 '"button": {' src/data/component-metadata.json; ls packages/evo-marko/scripts/`
