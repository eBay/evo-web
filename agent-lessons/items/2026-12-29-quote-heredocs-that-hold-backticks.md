---
source: self-correction
disposition: open
---

# Quote a heredoc whose body holds backticks

Twice while editing a changeset and an agent-feedback item through `python3 - <<EOF`, zsh ran the Markdown code spans in the body as commands. That dropped the class names from a changeset, and in the second case an assertion on an empty string passed and spliced text into the wrong place. Both times I caught it in the diff and redid the edit with `<<'EOF'`.

Disposition: open, raised 2026-12-29. Candidate: a line saying to always quote the heredoc delimiter unless the body needs shell expansion, passing values as arguments or environment variables instead.
