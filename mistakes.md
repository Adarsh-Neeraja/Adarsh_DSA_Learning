# Mistakes

One line per mistake, newest last. Read this before a session — it's a list of *my* failure
modes, not generic advice.

| date | pattern | mistake | how to spot it |
|---|---|---|---|
| 2026-12-13 | recursion / take-skip | forgot `cur.remove(...)` after the take branch | right count of answers, wrong contents |
| 2026-12-13 | java / collections | `res.add(cur)` instead of `res.add(new ArrayList<>(cur))` | every entry in the result is identical |
