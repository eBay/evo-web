# Fact-check prompt

Send this to a fresh reviewer after you have merged the per-component
reports into draft files and re-checked the claims in step 4. The
fact-checker gets the drafts and the contracts, not your reasoning.

```text
Fact-check two draft reports against the code and the contracts. READ ONLY:
do not edit anything in the repo at [repo path] (branch [branch]), and do
not edit the drafts; just report.

Drafts: [skin draft path] and [framework draft path]. Contracts:
[contract paths]. Resolve relative file paths in the drafts from [repo path];
leave absolute paths unchanged.

Find claims that are wrong, overstated, mis-cited or missing their scope:
1. Open each cited file and line. Does the code show what the draft says?
   Lines off by a few are minor; a citation that does not support the claim
   is major.
2. Does the quoted contract rule say what the draft attributes to it? Quote
   the contract when it does not.
3. Look hardest at counts, claims about "all" or "every" package, claims
   that something is absent (try to disprove them with your own search),
   and behavior stated as fact that really needs a browser.
4. Check each "Already compliant" item: does the quoted contract text
   really allow it?
5. Check each proposed fix for a side effect the draft missed: what else
   keys on the attribute, class or element the fix changes?

Check every Skin item, and at least half the framework rows, prioritizing
anything that affects several packages.

Report a list of problems, each with the draft's claim, what the code or
contract shows (file:line or a quote) and severity (wrong, overstated,
mis-cited, missed side effect, minor). Also say how many claims you checked
and how many held. Keep it under about 700 words.
```
