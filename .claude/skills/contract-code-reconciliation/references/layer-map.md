# Where each layer lives

Paths are from the evo-web repo root. Confirm every path with `ls` or a
search; component names differ between packages, so a missing folder under
the contract's name does not mean the layer is missing.

| Layer                     | Where to look                                         | Notes                                                                                                                                                                                                                                        |
| ------------------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Skin module               | `packages/skin/src/sass/<block>/<block>.scss`         | Deprecated modules and selectors carry a `DEPRECATED` comment near the top of the file. Shared styles come from `packages/skin/src/sass/mixins/`.                                                                                            |
| Skin stories              | `packages/skin/src/sass/<block>/stories/*.stories.js` | Each export is a story; the HTML is in the template string. RTL and text-spacing stories repeat markup, so check them too.                                                                                                                   |
| Docs pages                | `src/routes/_index/components/<name>/`                | `css+page.marko` (markup and prose), `accessibility+page.marko`, `+page.marko`. `<component-demo component="x" variant="y"/>` renders the Skin story `y` from the `x` stories through `getStoryHtml`, so its markup lives in the story file. |
| evo-marko (Marko 6)       | `packages/evo-marko/src/tags/evo-<name>/`             | Internal helper tags (roving tabindex, typeahead, expander) live in `packages/evo-marko/src/tags/tags/`.                                                                                                                                     |
| evo-react (React 19)      | `packages/evo-react/src/<name>/`                      | No `evo-` prefix on the folder.                                                                                                                                                                                                              |
| ebayui-core (Marko 5)     | `packages/ebayui-core/src/components/ebay-<name>/`    | Logic in `component.ts`, markup in `index.marko`.                                                                                                                                                                                            |
| ebayui-core-react         | `packages/ebayui-core-react/src/ebay-<name>/`         | Shared hooks in `packages/ebayui-core-react/src/common/`.                                                                                                                                                                                    |
| Shared keyboard and focus | `node_modules/makeup-*`                               | The legacy packages and some new ones use makeup-js (roving tabindex, expander, typeahead, navigation emitter). Read the built code to confirm behavior.                                                                                     |
| Tests                     | `test/` (Marko), `__tests__/` or `test/` (React)      | Look for `describe.skip` and `it.skip` when judging coverage.                                                                                                                                                                                |

## Naming traps

A contract name often maps to a different name, or to a variant, in a
package. Search before concluding a layer is missing:

1. Search each package for the contract's name, its words in other orders,
   and older names the contract mentions in its Web section, Known
   deviations or Open questions (contracts often say what the
   implementation is called today).
2. Check `src/data/component-metadata.json` for the docs route and related
   names.
3. A contract may map to a variant of another component. Examples from the
   menu family: Navigation Menu is `fake-menu` in every framework package and
   `navigation-menu` in Skin; Filter Menu is `evo-menu` with
   `variant="filter"` in `evo-marko` and `evo-react`, but its own
   `ebay-filter-menu` in the legacy packages.
4. A trigger or container may live in a separate component (`menu-button`,
   `fake-menu-button`). If the contract covers the popover behavior, include
   that component's files in the layer table.
