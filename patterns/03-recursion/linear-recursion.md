# Linear Recursion

> **When I reach for it** — the answer for `n` is one operation on the answer for `n-1` (a single self-call, shrinking `n` → a straight chain, not a tree).
> **Core move** — `f(n) = n ∘ f(n-1)` with a base case for the smallest `n`.

---

## Factorial

`solved 15 Dec · review 16 Dec → 22 Dec → 14 Jan`

**Problem.** Return `n!` = `n × (n-1) × … × 1`, with `0! = 1`.

**How I solved it.** Trusted the recursion to return `factorial(n-1)`, then multiplied by `n`. Stopped at the base case `n == 0 || n == 1`.

**My code** — runnable: [`src/recursion/LinearRecursion.java`](../../src/recursion/LinearRecursion.java)

```java
public int factorial(int n) {
    if (n == 0 || n == 1) return 1;
    return n * factorial(n - 1);
}
```

**🐞 Where I slipped → fix.**
- The base case must include `0`, not just `1` — otherwise `factorial(0)` recurses to negative `n` forever → `StackOverflowError`. (Also reject `n < 0` if inputs aren't guaranteed.)
- `int` overflows at `13!` (≈ 6.2e9). Right for small `n`, silently negative/garbage after. Use `long` (good to `20!`) or `BigInteger`.

**Why it works.**

```
fact(4) = 4 * fact(3)                 ← winding down (push)
          fact(3) = 3 * fact(2)
                    fact(2) = 2 * fact(1)
                              fact(1) = 1 ← base, stop
                    fact(2) = 2 * 1  = 2  ← unwinding (pop)
          fact(3) = 3 * 2  = 6
fact(4) = 4 * 6  = 24
```

Nothing multiplies until the base is hit — the real work happens on the way back up.

`Time O(n) · Space O(n)` (call stack, not tail-optimized in Java) — edge cases: `0` (base case I always forget), `13` (overflow), `-3` (no valid base).

<details>
<summary>↗ related problems (I follow Striver — open only when revisiting)</summary>

- [LC 50 · Pow(x, n)](https://leetcode.com/problems/powx-n/) — same chain, halve `n` for `O(log n)`
- [LC 509 · Fibonacci](https://leetcode.com/problems/fibonacci-number/) — two self-calls → a tree, memoize

</details>
