# Factorial · recursion

`solved 15 Dec · review 16 Dec → 22 Dec → 14 Jan`

> **Pattern** — Linear Recursion
> **Reach for it when** — the answer for `n` is one operation on the answer for `n-1` (a single self-call, shrinking `n` → a straight chain, not a tree).
> **Core move** — `f(n) = n ∘ f(n-1)` with a base case for the smallest `n`.

---

**Problem.** Return `n!` = `n × (n-1) × … × 1`, with `0! = 1`.

---

**How my thinking went.**

1. **First instinct.** A loop multiplying `1..n` works, but factorial is the textbook place to *trust the recursion*: assume `factorial(n-1)` is correct, multiply by `n`.

2. **Base case.** Stop at the smallest `n`. My reflex was `n == 1`...

3. **Trap → base must include `0`.** With only `n == 1`, `factorial(0)` recurses to `-1, -2, …` forever → `StackOverflowError`. So the base is `n == 0 || n == 1` (and reject `n < 0` if inputs aren't guaranteed).

4. **Trap → `int` overflows fast.** `13! ≈ 6.2e9` blows past `int`, silently going negative/garbage. Use `long` (good to `20!`) or `BigInteger` for anything real.

5. **Landed on.** Base `0||1`, else `n * factorial(n-1)`. The work happens on the way *back up*, not down.

---

**See it on a testcase.**

```
fact(4) = 4 * fact(3)                     ← winding down (push)
          fact(3) = 3 * fact(2)
                    fact(2) = 2 * fact(1)
                              fact(1) = 1  ← base, stop
                    fact(2) = 2 * 1  =  2  ← unwinding (pop)
          fact(3) = 3 * 2  =  6
fact(4) = 4 * 6  = 24
```

Nothing multiplies until the base is hit — the real work is on the pop, not the push.

---

**My code** — runnable: [`src/recursion/Factorial.java`](../../src/recursion/Factorial.java)

```java
public int factorial(int n) {
    if (n == 0 || n == 1) return 1;
    return n * factorial(n - 1);
}
```

---

**Traps that bit me (quick ref).**

- Base case must include `0`, not just `1` → else `factorial(0)` recurses forever → `StackOverflowError`.

- `int` overflows at `13!` → use `long` (to `20!`) or `BigInteger` → [[java-for-dsa]].

---

`Time O(n) · Space O(n)` (call stack, no tail-call optimization in Java) — edge cases: `0` (the base I always forget), `13` (overflow), `-3` (no valid base).

<details>
<summary>↗ related problems (I follow Striver — open only when revisiting)</summary>

- [[pow-x-n]] — same chain, but halve `n` for `O(log n)`
- [LC 509 · Fibonacci](https://leetcode.com/problems/fibonacci-number/) — two self-calls → a tree, memoize

</details>
