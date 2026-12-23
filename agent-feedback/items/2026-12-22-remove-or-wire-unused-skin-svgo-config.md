---
type: cleanup
impact: low
effort: low
site: packages/skin/scripts/svgo.config.ts › default export
---

# Remove or wire up the unused Skin svgo config

`packages/skin/scripts/svgo.config.ts` lists svgo plugins such as `removeDimensions` and `removeUnknownsAndDefaults`, but no script, package.json or config loads it. svgo is only installed through cssnano's `postcss-svgo`. Icon dimensions are actually stripped by `normalizeFiles` and `processSymbolToSVG` in `packages/skin/scripts/generate-images.ts`. The file suggests an optimisation step that does not run, which led to a wrong explanation of the icon build during review. Either delete it or call it from `genSVG` on purpose. Only the Skin package and the repo root were searched.

Check: `grep -rn "svgo" --exclude-dir=node_modules --exclude-dir=dist -I .` returns only lockfile entries and the config file itself.
