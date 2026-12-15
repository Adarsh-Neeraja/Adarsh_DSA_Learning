# Fast Exponentiation (Binary Exponentiation)

> **When I reach for it** — compute `x^n` fast, or any associative operation repeated `n` times (matrix power, modular power).
> **Core move** — halve the exponent while squaring the base: `x^n = (x²)^(n/2)`, multiply in one extra `x` when the bit is odd. `O(log n)` instead of `O(n)`.

---

## Pow(x, n) · LC 50

`solved 15 Dec · review 16 Dec → 22 Dec → 14 Jan`

**Problem.** Implement `x^n` (`x` is a `double`, `n` is a signed `int`), negative exponents included.

**How I solved it.** Iterative binary exponentiation. For `n < 0` I flip to `1/x` and make the exponent positive, then loop: if the exponent is odd, strip one `x` into `ans`; if even, square `x` and halve the exponent.

**My code** — runnable: [`src/basic_math/FastExponentiation.java`](../../src/basic_math/FastExponentiation.java)

```java
public double myPow(double x, int n) {
    double ans = 1;
    if (n < 0) {
        n = -(n + 1);   // avoid overflow: -(MIN_VALUE+1) fits in int
        x = 1 / x;
        ans = ans * x;  // pays back the "+1" I subtracted above
    }
    if (n == 0) {
        return ans;     // was `return 1` — the bug (see below)
    }
    while (n > 0) {
        if (n % 2 == 1) { n = n - 1; ans = ans * x; }
        else            { n = n / 2; x = x * x;     }
    }
    return ans;
}
```

**🐞 Where I slipped → fix.**
- **`return 1` instead of `return ans` (the real logic bug).** The `n == 0` check sits *after* the negative block. For `n == -1`, `-(n+1)` makes `n == 0`, so I'd already put `1/x` into `ans` — then `return 1` threw it away. `myPow(2, -1)` gave `1` instead of `0.5`. Fix: `return ans`. (`n == 0` with positive `n` still returns `1`, since `ans` is untouched.)
- **`Integer.MIN_VALUE` overflow — handled, don't forget *why*.** `n` ranges over a signed int, so `-n` for `n = -2147483648` overflows (there is no `+2147483648` in an `int`). The `-(n+1)` trick computes `|n| - 1` safely; the compensating `ans *= x` adds the missing factor back. See [[java-for-dsa]].
- **Floating-point drift — NOT a logic bug, failed `x = -0.9999999968539456, n = -1669585506` (got `191.06373`, want `191.06370`, off by ~3e-5 > the 1e-5 tolerance).** With `x ≈ ±1` and `|n| ≈ 1.6e9`, the answer is wildly sensitive to rounding. My loop squares the **base** ~31 times, so each squaring's rounding compounds into the next. Fix = the recursive form below, which squares the **partial result** and never squares `x`, so error stays balanced. This is IEEE-754 `double` behaviour, same in any language — see [[java-for-dsa]].

**Final solution that clears the precision case (recursive divide & conquer):**

```java
public double myPow(double x, int n) {
    long N = n;            // widen FIRST, so -N can't overflow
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

**Why it works.**

```
x^13, 13 = 1101b
 half = x^6          (recurse)
 x^6  : half = x^3,  x^6  = (x^3)^2
 x^3  : half = x^1,  x^3  = (x^1)^2 * x   (odd)
 x^1  : half = x^0,  x^1  = 1 * x         (odd)
→ every level squares the sub-answer; x itself is multiplied in only on odd bits
```

Halving the exponent each step ⇒ `O(log n)` multiplications. `long N = n; N = -N;` sidesteps the MIN_VALUE overflow more cleanly than `-(n+1)`. Squaring `half` (not `x`) keeps the given `x` exact, so rounding error doesn't snowball.

`Time O(log n) · Space O(1) iterative, O(log n) recursive` — edge cases: `n = 0`, `n = -1`, `n = Integer.MIN_VALUE`, `x ≈ ±1` with huge `|n|` (precision).

<details>
<summary>↗ related problems (I follow Striver — open only when revisiting)</summary>

- [LC 50 · Pow(x, n)](https://leetcode.com/problems/powx-n/)
- [LC 372 · Super Pow](https://leetcode.com/problems/super-pow/) — modular binary exponentiation
- Matrix exponentiation (fast Fibonacci) — same halving, matrices instead of doubles

</details>
