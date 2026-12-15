# DSA notes repo (Java, Striver A2Z)

## Task
I paste a problem + the code I wrote. You turn it into a **note for future-me**.
This is my personal problem-solving log. The point is NOT to explain the clean final
answer — nobody reaches the optimal solution first, not even me. The point is to capture
**how my mind got there**: the first dumb idea, the insight that improved it, and every
trap I tripped over on the way (and how I fixed it). Future-me will have forgotten all of
it; the note must rebuild the *idea* in my head in seconds. Write nothing but the note.

## Files
- Note: `patterns/<##-topic>/<problem-name>.md` — **one file per PROBLEM**, named after
  the **problem** (`fast-exponentiation.md`, `reverse-number.md`), so I find it by name
  without scanning the folder. The pattern is written *inside* the file, not in the path.
  (Old files may hold several problems under one pattern — leave them; new ones are 1-per-file.)
- `README.md`: the index. Add/adjust the one list line, and bump the tally.
- `mistakes.md` / `java-for-dsa.md`: append only if I hit a new bug / Java trap.
- Notes are plain **Markdown**, read inside VS Code. No HTML/CSS/JS. Do not create any.
- Runnable code: `src/<topic>/<ProblemName>.java` — mirrors the note's topic folder as a Java
  **package** (`01-basic-math` → `package basic_math;`, drop the number, hyphens → `_`).
  **One `.java` per problem file**, class in PascalCase after the problem
  (`fast-exponentiation.md` → `FastExponentiation.java`), with a `main` that runs it on the
  note's edge cases, each with an `// expect:` comment. The `.java` is canonical/runnable;
  the note's ```java fence is the solve-time **snapshot** (don't resync it). In the note,
  append the runnable path to the **My code** line:
  `` **My code** — runnable: [`src/<topic>/<ProblemName>.java`](../../src/<topic>/<ProblemName>.java) ``.

## Note format (Markdown) — copy `patterns/_template.md`
A note = one problem. Keep it **clean, aligned, scannable** — I should catch the idea at a
glance, not read a wall of prose.

**Breathe (spacing matters to me).** Never pile lines up. Put a **blank line between every
numbered step and every bullet** (loose lists — this makes the rendered view airy, not
cramped), a blank line around every fenced block, and a blank line between every section.
Prefer space over density; a note that looks roomy is one I'll actually re-read.

**Header (top of file):**
- `# <Problem title> · <source e.g. LC 50>`
- `` `solved <date> · review d1 → d2 → d3` ``
- `> **Pattern** — <name>` then `> **Reach for it when** — <trigger / structural tell>`
  then `> **Core move** — <the recurrence / trick in one line>`

**Body (in this order):**
1. **Problem.** — 1–2 line restatement in my words.
2. **How my thinking went.** — THE heart of the note. Walk the real path my mind took, as
   an ordered build-up, not a finished lecture. Each step gets its own line/beat:
   - start with the **brute / first instinct** ("just multiply x by itself n times"),
   - then the **insight** that made it better ("n even → square it, halve n; n odd → peel one x"),
   - and splice in **each trap exactly where I hit it** ("here n = MIN_VALUE overflowed when
     I did -n …", "then doubles lost precision, so I …") with the fix right next to it.
   Use arrows / short steps. This section is the story of the solve — spend the words here.
3. **See it on a testcase.** — a concrete worked example in a fenced ``` block, **aligned**
   (columns line up, arrows show the move), so the mechanism is obvious at a glance. Pick a
   case that exposes the trick (and an edge/trap case if that's where the lesson is). ASCII
   only — never Mermaid, no images. Include this whenever it makes the idea land faster
   (almost always); skip only if the idea is genuinely one trivial line.
4. **My code** — the Java I actually wrote, in a ```java block, + the runnable path line.
5. **Traps that bit me (quick ref).** — the real mistakes *I* made, distilled to one scannable
   line each so future-me can re-arm fast (overflow on `-n`, `double` rounding, off-by-one…).
   Only genuine traps — never invent a debugging history I didn't have. "— clean run this
   time" if there was none.
6. One line: `` `Time O(?) · Space O(?)` `` + the edge cases that actually bite.
7. Related/LC links go **inside a collapsed `<details>`** block (summary noting I follow
   Striver) so they don't flashbang the end of the file — I open them only when revisiting.

## When I paste a problem
Build the **How my thinking went** section from the path I describe — the ideas I tried, the
order, and the bugs I hit. If I didn't spell out the journey or a mistake, ask me briefly
(e.g. "what did you try first?" / "where did it break?") rather than inventing one; leave the
traps section to genuine ones only. Never flatten my messy real path into a clean fake one.

## Token rules
- Do NOT explore or list the repo. Open only the files named above.
- Targeted edits on `README.md`; don't re-read the whole file if avoidable.
- No summaries, no explanations after edits. Reply `Done: <files changed>`.

## Git
Never run git commit, push, or save.sh. I commit myself.
