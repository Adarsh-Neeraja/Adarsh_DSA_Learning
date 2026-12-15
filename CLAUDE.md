# DSA notes repo (Java, Striver A2Z)

## Task
I paste a problem + the code I wrote. You record it as a note. This is **my personal
problem-solving log** — for future-me to refer to, not for anyone else. Write nothing else.

## Files
- Note: `patterns/<##-topic>/<pattern-name>.md` — **one file per PATTERN**.
  If the pattern already has a file, append the new problem as another `## <Problem>` block
  inside it; don't create a new file.
- `README.md`: the index. Add/adjust the one list line, and bump the tally.
- `mistakes.md` / `java-for-dsa.md`: append only if I hit a new bug / Java trap.
- Notes are plain **Markdown**, read inside VS Code. No HTML/CSS/JS. Do not create any.
- Runnable code: `src/<topic>/<ClassName>.java` — mirrors the note's topic folder as a Java
  **package** (`01-basic-math` → `package basic_math;`, drop the number, hyphens → `_`).
  **One `.java` per pattern file**, class named in PascalCase after the pattern
  (`reverse-number.md` → `ReverseNumber.java`). Add each new problem as another method +
  a line in `main` that runs it on the note's edge cases, with an `// expect:` comment.
  The `.java` is canonical/runnable; the note's ```java fence is the solve-time **snapshot**
  (don't resync it). In the note, append the runnable path to the **My code** line:
  `` **My code** — runnable: [`src/<topic>/<ClassName>.java`](../../src/<topic>/<ClassName>.java) ``.

## Note format (Markdown) — copy `patterns/_template.md`
A note = a pattern header, then one block per problem I solved under it.

**Pattern header (once, top of file):**
- `# <Pattern Name>`
- `> **When I reach for it** — <trigger / structural tell>`
- `> **Core move** — <the recurrence / trick in one line>`

**Per problem (repeat):**
1. `## <Problem title> · <source e.g. LC 9>` then `` `solved <date> · review d1 → d2 → d3` ``
2. **Problem.** — 1–2 line restatement
3. **How I solved it.** — my approach, in plain words
4. **My code** — the Java I actually wrote, in a ```java block
5. **🐞 Where I slipped → fix.** — the real mistakes *I* made and how I fixed them.
   If I didn't report any, list only genuine logic traps for this problem; never invent a
   debugging history I didn't have. Write "— clean run this time" if there's nothing.
6. **Why it works.** — short reasoning; ASCII trace in a ``` block *only* if the mechanism
   is invisible otherwise. ASCII only — never Mermaid, no images.
7. One line: `` `Time O(?) · Space O(?)` `` + the edge cases that bite.
8. Related/LC links go **inside a collapsed `<details>`** block (summary noting I follow
   Striver) so they don't flashbang the end of the file — I open them only when revisiting.

Keep it straightforward and clean: aligned, fenced code, minimal decoration.

## When I paste a problem
Use the code and the mistakes I describe. If I didn't mention a mistake, ask me briefly
or leave the slip section to genuine traps — don't fabricate one.

## Token rules
- Do NOT explore or list the repo. Open only the files named above.
- Targeted edits on `README.md`; don't re-read the whole file if avoidable.
- No summaries, no explanations after edits. Reply `Done: <files changed>`.

## Git
Never run git commit, push, or save.sh. I commit myself.
