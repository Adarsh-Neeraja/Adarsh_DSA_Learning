# Mistakes

One line per mistake, newest last. Read this before a session — it's a list of *my* failure
modes, not generic advice.

| date | pattern | mistake | how to spot it |
|---|---|---|---|
| 2026-12-13 | recursion / take-skip | forgot `cur.remove(...)` after the take branch | right count of answers, wrong contents |
| 2026-12-13 | java / collections | `res.add(cur)` instead of `res.add(new ArrayList<>(cur))` | every entry in the result is identical |
| 2026-12-15 | recursion / fast-power | `return 1` on the `n==0` branch, which also catches `n==-1` after `-(n+1)` — dropped the `1/x` already in `ans` | `myPow(2,-1)` gives `1` instead of `0.5` |
| 2026-12-15 | recursion / fast-power | squared the **base** repeatedly → float drift; fix is to square the partial **result** | answer off at ~5th decimal (>1e-5) for `x≈±1`, huge `|n|` |
| 2026-12-15 | basic math / divisors | looped divisor check to `n` not `n/2`, so `n` divides itself into the sum | a real perfect number returns false |
