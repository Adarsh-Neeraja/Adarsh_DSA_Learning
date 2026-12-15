# Digit-Power Sum

> **When I reach for it** — peel every digit, apply the *same* function to each, accumulate, compare to `n` (Armstrong / narcissistic numbers).
> **Core move** — digit count = `floor(log10(n)) + 1`, then `sum += digit ^ power` per peeled digit.

---

## Armstrong Number

`solved 15 Dec · review 16 Dec → 22 Dec → 14 Jan`

**Problem.** Return true if `n` equals the sum of its own digits each raised to the power of the digit count (e.g. `153 = 1³ + 5³ + 3³`).

**How I solved it.** Found the number of digits with `log10`, then peeled each digit and added `digit^power` to a running sum, comparing `sum == n` at the end.

**My code** — runnable: [`src/basic_math/DigitPowerSum.java`](../../src/basic_math/DigitPowerSum.java)

```java
public boolean isArmstrong(int n) {
    int armst_num = 0, temp = n;
    int power = (int) Math.floor(Math.log10(n)) + 1;
    while (temp > 0) {
        armst_num += Math.pow(temp % 10, power);
        temp /= 10;
    }
    return n == armst_num;
}
```

**🐞 Where I slipped → fix.**
- `Math.log10(0)` is `-Infinity`, so `n = 0` (or negatives) breaks the digit count. Special-case `n == 0` and reject negatives.
- `Math.pow` returns a `double` and computes in floating point — `Math.pow(5,3)` can come back `124.9999…`, and the implicit cast into `int` truncates to `124`. For larger digits/powers, swap in an integer power loop (`r *= d`) to be safe.

**Why it works.**

```
n = 153, power = floor(log10 153)+1 = 3
 peel 3 → 3³ = 27  → sum = 27
 peel 5 → 5³ = 125 → sum = 152
 peel 1 → 1³ = 1   → sum = 153
 sum (153) == n (153) → true
```

`Time O(log₁₀ n) · Space O(1)` — edge cases: `5` (single digit, power 1), `9474` (stresses pow precision), `0`.

<details>
<summary>↗ related problems (I follow Striver — open only when revisiting)</summary>

- [Reverse a Number](reverse-number.md) — same peel loop, builds a number instead
- [LC 202 · Happy Number](https://leetcode.com/problems/happy-number/) — peel + sum of squares + cycle detection

</details>
