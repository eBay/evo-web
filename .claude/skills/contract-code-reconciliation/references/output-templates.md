# Output templates

Both files follow the reader's needs: the Skin file is a to-do list for a
PR, the framework file is a record with evidence. Write plain sentences,
absolute dates, and one item per numbered line. Bold the item's title so a
reader skimming the bold alone gets the list.

## Skin file: `<prefix>-contract-gaps-skin.md`

```markdown
# [PR #NNNN | Family]: Skin changes to meet the [component] contracts

Recorded YYYY-MM-DD. For [the engineer and reviewers of PR #NNNN | whoever
owns the Skin work]. The [names] contracts are canonical: they prescribe,
and they do not change. Every place Skin or its docs disagree with them is
listed below as a Skin change. Only the contracts were used. Places that
looked like gaps but already comply are listed at the end, with the
contract text that allows them.

Skin is static markup, so only roles, attributes, structure and CSS can
disagree with a contract here. Keyboard and focus rules are in
`<prefix>-contract-gaps-marko-react.md`. Every item was checked in the code
on YYYY-MM-DD.

[Optional: the facts that shape scope, such as which modules the PR adds
versus which were already on main, and which modules are deprecated.]

## Docs and stories

Markup and prose only. No CSS changes, no changeset.

1. **[What is wrong, as a short statement].** The contract says [quote or
   close paraphrase]. [What Skin does now.] [Exact change] in
   `path:line`. [Side effect, if any.] [_Not in the PR's diff._ if so]

## CSS

These change published `@ebay/skin` styles, so they need a changeset and a
Percy review.

1. **[...]** Same shape; say additive (minor) or visual change.

## Needs design input

The contract is clear; only the visual treatment is open.

1. **[...]** What must be decided, by whom, and where the change lands.

## Already compliant, no change

1. **[Topic].** [Contract text that allows it] so [why Skin complies].

## Deprecated styles

[The deprecated CSS that breaks the contract, with lines, and why it is left
until removal.]
```

Leave out any section with no items, and say so in one line instead
("No CSS changes are needed.").

## Framework file: `<prefix>-contract-gaps-marko-react.md`

```markdown
# [Family]: Marko and React gaps against the [component] contracts

Recorded YYYY-MM-DD. Covers the [names] contracts in `evo-marko`,
`evo-react`, `ebayui-core` and `ebayui-core-react`. Only the contracts were
used. Each gap was found by reading the code against the contract text;
nothing was run in a browser. File and line evidence for every item is in
the appendix.

## Across [all the components]

1. [Gaps that affect several components or packages.]

## [Component]

1. `[package]`: [the gap in one sentence].

## Contract lines that contradict each other

1. [Only if found. Quote both lines. These are questions for the contract
   owner; nothing in code should pick a side.]

## Known deviations listed in the contracts

1. [Component]: [still accurate, fixed or wrong, and any gaps missing from
   the list].

## Appendix: evidence

### Method and limits

[Reviewers, what you re-checked by hand, how many claims the fact-check
checked and how many held, and what was not run.]

### [Component]

| Package | Contract rule | What the code does | Evidence |
| ------- | ------------- | ------------------ | -------- |

Passes: [the rules each package meets, briefly].

### What still needs a browser or screen reader

1. [...]
```
