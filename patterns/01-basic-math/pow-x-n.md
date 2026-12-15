# Pow(x, n) · LC 50

`solved 15 Dec · review 16 Dec → 22 Dec → 14 Jan`

> **Pattern** — Fast / Binary Exponentiation
> **Reach for it when** — compute `x^n` fast, or any associative op repeated `n` times (matrix power, modular power).
> **Core move** — halve the exponent while squaring: `x^n = (x²)^(n/2)`, multiply one extra `x` on an odd bit. `O(log n)` not `O(n)`.

---

**Problem.** Implement `x^n` where `x` is a `double` and `n` is a signed `int` — negative exponents included.

---

**How my thinking went.**

1. **First instinct (brute).** `x^n` is just `x` multiplied by itself `n` times → one loop, `ans *= x`, `n` times. Correct, but `O(n)`, and `n` can be ~2·10⁹. Too slow.

2. **The insight — split on even/odd.** I don't need `n` separate multiplies. If `n` is **even**, `x^n = (x·x)^(n/2)` → square the base, halve the exponent. If `n` is **odd**, peel one `x` into the answer (`ans *= x`, `n -= 1`) so it becomes even. Each step at least halves `n` ⇒ `O(log n)`.

3. **Trap → negatives.** `n < 0` means `x^n = 1/x^|n|`. So flip `x = 1/x` and make the exponent positive, then run the same loop.

4. **Trap → `-n` overflows at `MIN_VALUE`.** `n` is a signed int, so for `n = -2147483648` there is no `+2147483648` to flip to — `-n` overflows. I patched it with `n = -(n+1)` (that's `|n|-1`, always in range) and paid the missing factor back once with `ans *= x`. **Here the `n==0` ordering bit me:** that check sat *after* the negative block, and for `n == -1` the trick drives `n` to `0` with `1/x` already in `ans` — my `return 1` threw it away → `myPow(2,-1)` gave `1` not `0.5`. Fix: `return ans`.

5. **Trap → `double` precision drift (the real lesson).** Case `x = -0.9999999968539456, n = -1669585506`: my loop **squares the base ~31 times**, and each squaring's rounding compounds into the next, so with `x ≈ ±1` and huge `|n|` the answer drifted ~3e-5 — past the 1e-5 tolerance. Got `191.06373`, wanted `191.06370`.

6. **Landed on — recurse and square the *result*, not the base.** Widen `n` to `long` first (so `-N` can't overflow — cleaner than `-(n+1)`), then recurse: `half = pow(x, n/2)`, return `half*half` (even) or `half*half*x` (odd). The given `x` is never squared, so its rounding never snowballs. Clears the precision case.

---

**See it on a testcase.**

```
x^13   (13 = 1101b)                    recursion squares the SUB-ANSWER, never x
──────────────────────────────────────────────────────────────────────────────
 pow(x,13) ┐  odd  → half·half·x          half = pow(x,6)
 pow(x,6)  ┤  even → half·half            half = pow(x,3)
 pow(x,3)  ┤  odd  → half·half·x          half = pow(x,1)
 pow(x,1)  ┤  odd  → half·half·x          half = pow(x,0)
 pow(x,0)  ┘  base → 1
            └── x multiplied in ONLY on the odd bits (1,3,13) → x^13, in 4 steps not 13
```

---

**My code** — runnable: [`src/basic_math/PowXN.java`](../../src/basic_math/PowXN.java)

```java
// iterative — my first working version (has the return-ans fix)
public double myPow(double x, int n) {
    double ans = 1;
    if (n < 0) {
        n = -(n + 1);   // |n|-1, dodges MIN_VALUE overflow
        x = 1 / x;
        ans = ans * x;  // pays back the "+1" I subtracted
    }
    if (n == 0) return ans;          // was `return 1` — the bug for n == -1
    while (n > 0) {
        if (n % 2 == 1) { n = n - 1; ans = ans * x; }
        else            { n = n / 2; x = x * x;     }
    }
    return ans;
}

// final — recursive, clears the precision case
public double myPowStable(double x, int n) {
    long N = n;                       // widen FIRST so -N can't overflow
    if (N < 0) { x = 1 / x; N = -N; }
    return fastPow(x, N);
}
private double fastPow(double x, long n) {
    if (n == 0) return 1.0;
    double half = fastPow(x, n / 2);
    if (n % 2 == 0) return half * half;        // square the RESULT, not x
    else            return half * half * x;
}
```

---

**Traps that bit me (quick ref).**

- `n == 0` check must sit so the negative-path `ans` survives it → `return ans`, not `return 1`.

- `-n` overflows at `Integer.MIN_VALUE` → widen to `long` before flipping sign (or use `-(n+1)` + payback).

- `double` squaring of the base compounds rounding → square the partial **result** instead. IEEE-754, same in any language → [[java-for-dsa]].

---

`Time O(log n) · Space O(1) iterative, O(log n) recursive` — edge cases: `n = 0`, `n = -1`, `n = Integer.MIN_VALUE`, `x ≈ ±1` with huge `|n|` (precision).

<details>
<summary>↗ related problems (I follow Striver — open only when revisiting)</summary>

- [LC 50 · Pow(x, n)](https://leetcode.com/problems/powx-n/)
- [LC 372 · Super Pow](https://leetcode.com/problems/super-pow/) — modular binary exponentiation
- Matrix exponentiation (fast Fibonacci) — same halving, matrices instead of doubles
- [[factorial]] — same `f(n)→f(n-1)` chain, but linear; this one halves

</details>
