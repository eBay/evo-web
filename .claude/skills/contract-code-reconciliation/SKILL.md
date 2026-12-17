---
name: contract-code-reconciliation
description: >
  Reconciles an evo-web component's implementations with its design-system
  contract. Treats the contract as canonical, checks every Web rule in it
  against Skin (CSS, stories, docs pages) and the four framework packages
  (evo-marko, evo-react, ebayui-core, ebayui-core-react), verifies each
  finding in the code, and writes two files: the Skin changes a PR must make,
  sorted by kind, and the Marko and React gaps with file and line evidence.
  Use this whenever someone asks to check, audit, verify, reconcile or diff a
  component (or a family such as the menus or tips) against its contract,
  asks "does the code match the contract", "what's out of spec", "where do
  the implementations drift", wants a list of fixes a Skin PR needs to meet a
  contract, or pastes or points at a `.contract.md` file and asks for gaps,
  even if they never say "reconcile".
---

# contract-code-reconciliation

This skill audits and reports. It does not edit component code, stories,
docs or contracts, and it does not commit. Its output is two Markdown files
an engineer can act on line by line, plus a short summary in chat.

## The stance: contracts prescribe

The contract is canonical. It does not change; the code changes to meet it.
So every disagreement is written up as a change to the implementation, never
as "update the contract". Three consequences follow, and they are where an
audit most often goes wrong:

1. **Read the contract's own allowances before calling something a gap.**
   Items the contract marks optional ("descriptions are optional"), its Flex
   Zones ("whether descriptions are shown"), and definitions that already
   cover the behavior (`aria-current` marks location, not selection) make the
   implementation compliant. List these under "Already compliant" with the
   contract text quoted, so a reviewer sees why they were not flagged.
2. **Known deviations are recorded drift, not permission.** A gap the
   contract lists under Known deviations is still a gap to fix. Report it,
   and also say whether the listed deviation is still accurate.
3. **Open questions do not suspend a rule.** If a Core Invariant requires
   something and an Open question debates it, the rule as written stands.
   The one exception is two contract lines that contradict each other so no
   code can satisfy both; report those separately as questions for the
   contract owner, and do not pick a side in code.

Use only the contract. If a component spec (`.spec.json`) or an ADR is also
supplied, do not mine it for findings; say in the output that it was not
used. Gaps that exist only against a spec or an ADR belong to a different
audit.

## Inputs

1. **The contract**, for each component in scope: a file path, or text the
   user pastes. If the user pastes it, save it to a scratch folder outside
   the repo (for example `/tmp/contract-reconciliation/<component>.contract.md`)
   so reviewers read the exact text. Never guess a contract's content.
2. **The component names** the contracts cover.
3. **The output folder** for the two files. If the user hasn't named one,
   ask; don't write into the repo.
4. **Optional: the PR or branch** the Skin file is for. With it, each Skin
   item is marked as inside or outside the PR's diff.

## Procedure

Work through the steps in order.

### 1. Map each component to its implementations

Find every place the component is implemented before reading any rule.
`references/layer-map.md` says where each layer lives and lists the naming
traps (a contract name rarely matches every package's name). Build a table:
component, then for each of Skin module, Skin stories, docs pages,
`evo-marko`, `evo-react`, `ebayui-core`, `ebayui-core-react`, the path or
"none". A layer with no implementation is a finding in its own right ("there
is no fake menu button in `evo-react`, so its popover rules can't be
checked"); never silently drop it.

Note which Skin files are deprecated (a `DEPRECATED` comment at the top of
the SCSS, or a deprecation in the component's docs). Their stories are
checked like any other; their CSS is handled in step 6.

### 2. Turn the contract into a checklist

Read the whole contract, then list every rule that applies on web: Core
Invariants, Behavior, the Accessibility Contract, the Web section and its
Accessibility Contract, Keyboard, Screen reader, Pointer, Anti-patterns,
Content and Semantics rules. Quote each rule; number them. Mark each as
checkable from static markup and CSS (roles, attributes, element choice,
structure, wrapping, height, visual cues) or only from behavior (focus,
keys, dismissal). Skin can only be checked against the first kind;
framework packages against both. Also list the contract's Known deviations
and its optional items and Flex Zones, which feed step 1 of the stance.

### 3. Review, one reviewer per component

For more than one component, delegate: one read-only reviewer per
component, run in parallel, each with the contract file, the layer table and
its checklist. Use the prompt in `references/reviewer-prompt.md`. For a
single small component, doing the review yourself is fine; follow the same
evidence rules.

Reviewers must cite file and line for every gap, quote the contract rule it
breaks, and separate "confirmed by reading code" from "needs a browser or
screen reader". Shared behavior often lives outside the component folder
(makeup-js packages, `common/` folders, `evo-marko` internal tags); follow
the imports rather than reporting a behavior as missing.

### 4. Verify before anything reaches a file

A reviewer's report is a set of claims, not a result. Findings come back in
the same confident tone whether or not they are right, and in the audit this
skill was built from, a later fact-check found about 1 in 6 relayed claims
overstated or wrong. So:

1. **Re-open the evidence yourself** for every claim of these kinds: a count
   ("12 suites are skipped"), anything about "all" or "every" package, and
   anything claiming something is absent. Re-open every Skin item too,
   because the Skin file is what a PR acts on.
2. **Check each proposed fix for side effects**, not just the defect.
   Confirming that a gap is real says nothing about whether its fix is safe.
   Example from the menu audit: removing `aria-current="page"` from button
   items was correct, but Skin drew the tick only when that attribute was
   set, so the fix silently emptied a story. Read the CSS selectors and
   scripts that key on whatever the fix removes or adds, and write the side
   effect next to the fix.
3. **Run an independent fact-check** with the prompt in
   `references/fact-check-prompt.md`: a fresh reviewer re-opens the
   citations and the contract quotes and reports what doesn't hold. Fix
   every confirmed problem before writing. Record how many claims were
   checked and how many held.

### 5. Scope the Skin items

If a PR or branch was given, use that PR's changed-file list, or resolve
its actual base and head refs and run `git diff --name-only <base>...<head>`.
Do not assume `origin/main` and the current `HEAD`; ask if the refs cannot
be determined. Mark each Skin item whose file is absent as _not in the PR's
diff_. The marker tells the reviewer that fixing the item would grow the diff.

### 6. Sort the Skin items

Put every Skin item in exactly one group. Each item names the contract rule,
what Skin does now, the file and line, the exact change, and any side effect
from step 4.

1. **Docs and stories.** Markup and prose only: no published CSS changes,
   so no changeset. Docs demos rendered with `<component-demo>` come from
   Skin stories, so fix the story, not the page.
2. **CSS.** Changes to published `@ebay/skin` styles. Each needs a
   changeset and a Percy review; say whether it is additive (minor) or a
   visual change.
3. **Needs design input.** The contract's requirement is clear, but the
   visual treatment is not (for example, "disabled must not rely on color
   alone" without a chosen cue). Say what must be decided and by whom.
4. **Already compliant.** Looked like a gap, but the contract allows it.
   Quote the allowing text.
5. **Deprecated styles.** Contract breaks that live only in deprecated CSS
   scheduled for removal. Leave them, give the lines, and say that changing
   them would move consumers who still use them. Deprecated _stories_ are
   fixed under group 1 like any other.

### 7. Write the two files

Use the templates in `references/output-templates.md`:

1. `<prefix>-contract-gaps-skin.md`: the Skin file, grouped as in step 6.
2. `<prefix>-contract-gaps-marko-react.md`: the framework file. A short list
   per component first, then an appendix of evidence tables (package,
   contract rule, what the code does, file and line), passes, the state of
   each Known deviation, and what still needs a browser.

`<prefix>` is the PR (`pr-1234`) or the component family (`menu`). Each
file starts with the date (absolute, never "today"), who it is for, the
components and contracts covered, and a line saying only the contract was
used. Keep Skin content out of the framework file and framework content out
of the Skin file; each file stands alone.

### 8. Report in chat

Lead with where the two files are. Then give the count per Skin group, the
framework gaps that affect the most packages, any contract self-contradiction
from the stance, how many claims the fact-check checked and how many held,
and what still needs a browser or screen reader to confirm.

## What this skill does not do

- It does not fix anything. Applying the Skin file is a separate request.
- It does not change, propose changes to, or file issues against contracts.
- It does not file `agent-feedback/` items for the framework gaps; the
  framework file is the record. File one only if the user asks.
- It does not run tests or open a browser. Anything that needs runtime
  confirmation is listed as such, never stated as fact.
