# Reviewer prompt

Fill in the bracketed parts and send one prompt per component. Run the
reviewers in parallel. Give them the code and the contract, not your
expectations, so their reading isn't anchored to yours.

```text
You are auditing the eBay evo-web monorepo at [repo path] (branch [branch])
against a design-system contract. READ ONLY: do not edit, create, commit or
format any file in the repo.

Goal: find every place the [Component] implementations disagree with its
contract. The contract is [contract path]. Read it fully first. The contract
is canonical: it prescribes, and it does not change. Use only the contract;
do not use component specs or ADRs as a source of rules.

Rules to check: [paste the numbered checklist from step 2, each rule quoted,
each marked "static" or "behavior"].

Implementations to check, each separately:
[paste the layer table from step 1, one line per layer with paths, including
"none" rows]

Skin is static markup: check only roles, attributes, element choice,
structure and CSS there, and say so for behavior rules. Docs demos written
as <component-demo component="x" variant="y"/> render the Skin story y from
the x stories, so their markup is in the story file. Shared keyboard and
focus logic may live in makeup-js packages under node_modules, in common/
folders, or in packages/evo-marko/src/tags/tags/; follow the imports before
calling a behavior missing.

Before reporting a gap, check whether the contract itself allows it: items
it calls optional, its Flex Zones, and definitions that already cover the
behavior. Report those as "allowed", quoting the text. A behavior listed
under Known deviations is still a gap; report it and say whether the listed
deviation is still accurate.

Also report:
- Each Known deviation in the contract: still accurate, fixed, or wrong.
- Any two contract lines that contradict each other so no code can satisfy
  both.
- Contract rules with no test covering them in the package's tests, and any
  skipped test suites.

Evidence rules: every gap cites file path and line numbers and quotes the
exact contract rule it breaks. Mark each "confirmed by reading code" or
"needs a browser or screen reader". Do not report a gap from a guess; if you
did not open the file, say so. For each fix you suggest, say what else keys
on the thing the fix changes (a CSS selector, a script, another story) and
what that does.

Return: (a) a gaps table: Implementation | Contract rule | What the code does
| Evidence (file:line) | Confirmed or needs runtime test; (b) allowed items
with the contract text that allows them; (c) the state of each Known
deviation; (d) contract self-contradictions; (e) rules that cannot be
checked by reading code. Keep it under about 900 words.
```
