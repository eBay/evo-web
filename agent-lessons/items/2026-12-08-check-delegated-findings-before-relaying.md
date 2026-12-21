---
source: observed-failure
disposition: open
---

# Check a delegated finding before relaying it as fact

Findings that come back from a subagent read as confident whether or not they are right. Relayed unchecked, three kinds of claim go wrong most often: a count, a claim about "all" or "every" of something, and a claim that something is absent. In one review, a later fact-check found 9 of about 50 relayed claims overstated or wrong, and the user had already been told two of them. Before reporting a delegated finding, open its evidence for each claim of those three kinds, and label the rest as unchecked. This covers the steps inside a proposed fix as well as the headline finding: checking that a defect is real says nothing about a side step such as "also remove the stray closing tag". It recurred on 2026-12-14 in exactly that form.

Disposition: open, Arthur Khachatryan, raised 2026-12-08. A possible fix is one line in the agent instructions: delegated findings are claims to check, not results to forward.
