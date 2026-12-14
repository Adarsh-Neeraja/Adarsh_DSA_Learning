# DSA notes repo (Java, Striver A2Z)

## Task
I paste a solved problem + my code. You write/extend the pattern note. Nothing else.

## Files
- Note: `patterns/<##-topic>/<pattern-name>.md` — **one per PATTERN**. If the pattern
  already has a file, add the new problem as a section inside it; don't make a new file.
- `README.md`: the index. Add/adjust the one list line for the note, and bump the tally.
- `mistakes.md` / `java-for-dsa.md`: append only if I hit a new bug / Java trap.
- Notes are plain **Markdown** — read and reviewed inside VS Code, never a browser.
  There is no HTML/CSS/JS. Do not create any.

## Note format (~70 lines, Markdown)
Copy the skeleton from `patterns/_template.md`. Section order:

1. `# Title — hook` then a context line: `Pattern ## · Topic · solved <date> · review d1 → d2 → d3`
2. `## 🎯 How I know it's this` — trigger phrases (blockquote) + the structural tell
3. `## 💡 Idea` — core move + key line/formula in a code block
4. `## 🔁 Trace — <input>` — an **ASCII diagram** (step table or recursion tree) only if the
   mechanism is otherwise invisible. ASCII inside a ``` fenced block — never Mermaid, no images.
5. `## ✅ Reference solution` — the accepted Java code
6. `## 🐞 Bugs waiting here` — numbered, each with a `→ symptom:` line
7. `## 🧪 Tests that matter` — a Markdown table: input | expect | why it's in the list
8. `## ⏱ Complexity` — small table: Time / Space + why
9. `## → Next` — related LC problems as links

Keep tables aligned and code fenced with the language. ASCII diagrams go in plain ``` blocks.

## Token rules
- Do NOT explore or list the repo. Open only the files named above.
- For `README.md` / `.md` indexes: append or edit with a targeted edit; don't re-read the
  whole file if avoidable.
- No summaries, no explanations after edits. Reply `Done: <files changed>`.

## Git
Never run git commit, push, or save.sh. I commit myself.
