# Armstrong Number · basic math

`solved 15 Dec · review 16 Dec → 22 Dec → 14 Jan`

> **Pattern** — Digit-Power Sum
> **Reach for it when** — peel every digit, apply the *same* function to each, accumulate, compare to `n` (Armstrong / narcissistic).
> **Core move** — digit count = `floor(log10(n)) + 1`, then `sum += digit ^ power` per peeled digit.

---

**Problem.** Return true if `n` equals the sum of its own digits each raised to the digit count — e.g. `153 = 1³ + 5³ + 3³`.

---

**How my thinking went.**

1. **First instinct.** Same digit-peel loop as reversing a number, but instead of rebuilding I accumulate `digit^power` and compare to `n`.

2. **Getting `power`.** `power` = number of digits. I could count them in a pre-loop, but `floor(log10(n)) + 1` gives it in one line.

3. **Trap → `log10` blows up on 0 and negatives.** `Math.log10(0)` is `-Infinity`, negatives are `NaN`, so the digit count is garbage. Patched: special-case `n == 0` (treat as Armstrong), reject `n < 0`.

4. **Trap → `Math.pow` returns a `double` that rounds.** `Math.pow(5,3)` can come back `124.9999…`, and casting to `int` truncates to `124`, silently wrong. For bigger digits/powers I'd swap in an integer power loop (`r *= d`). Here the test values stay exact, but I noted it.

5. **Landed on.** Guard 0/neg, `power = log10+1`, peel-and-accumulate, `sum == n`.

---

**See it on a testcase.**

```
n = 153     power = floor(log10 153) + 1 = 3
                                   sum
 peel 3 →  3³ = 27   →  sum =  27
 peel 5 →  5³ = 125  →  sum = 152
 peel 1 →  1³ = 1    →  sum = 153
 sum(153) == n(153)  →  true
```

---

**My code** — runnable: [`src/basic_math/ArmstrongNumber.java`](../../src/basic_math/ArmstrongNumber.java)

```java
public boolean isArmstrong(int n) {
    if (n < 0)  return false;          // log10 breaks on negatives
    if (n == 0) return true;           // and on 0
    int armst_num = 0, temp = n;
    int power = (int) Math.floor(Math.log10(n)) + 1;
    while (temp > 0) {
        armst_num += Math.pow(temp % 10, power);
        temp /= 10;
    }
    return n == armst_num;
}
```

---

**Traps that bit me (quick ref).**

- `Math.log10` on `0` → `-Infinity`, on negatives → `NaN` → guard both before using it for the digit count.

- `Math.pow` is floating point → may land at `x.9999…` and truncate low on cast. Use an integer power loop when digits/powers grow → [[java-for-dsa]].

---

`Time O(log₁₀ n) · Space O(1)` — edge cases: `5` (single digit, power 1), `9474` (stresses pow precision), `0`.

<details>
<summary>↗ related problems (I follow Striver — open only when revisiting)</summary>

- [[palindrome-number]] — same peel loop, builds a number instead of summing powers
- [LC 202 · Happy Number](https://leetcode.com/problems/happy-number/) — peel + sum of squares + cycle detection

</details>
