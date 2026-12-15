# Perfect Number · LC 507

`solved 15 Dec · review 16 Dec → 22 Dec → 14 Jan`

> **Pattern** — Divisor Enumeration
> **Reach for it when** — sum/count/test divisors: perfect, abundant, deficient numbers, prime check.
> **Core move** — walk `i` only up to `n/2` (proper divisors) or `√n` (all divisors), test `n % i == 0`.

---

**Problem.** Return true if `n` equals the sum of its *proper* divisors (all divisors except `n` itself) — e.g. `28 = 1+2+4+7+14`.

---

**How my thinking went.**

1. **First instinct (brute).** Loop `i` from `1` to `n`, add every `i` that divides `n`, check `sum == n`.

2. **Trap → that's wrong, not just slow.** When `i == n`, `n` divides `n`, so `n` itself lands in `sum` — and then `sum == n` can *never* hold for a real perfect number (it'd need the proper divisors to sum to `0`). So I must exclude `n` itself.

3. **The fix doubles as the speed-up.** The largest *proper* divisor of `n` is at most `n/2` (anything bigger would need a co-divisor `< 2`, impossible). So stop the loop at `n/2`: excludes `n` (correctness) and halves the range (speed).

4. **Guard the small cases.** `n <= 1` has no proper divisors summing to it → false.

5. **Landed on.** `n<=1` guard, sum divisors `1..n/2`, `sum == n`. (Could push to `O(√n)` by adding both `i` and `n/i` per pair — noted, not needed yet.)

---

**See it on a testcase.**

```
n = 28     divisors i in 1..14 (= n/2)
 i : 1  2  3  4  5  6  7 ...14
     ✓  ✓  ✗  ✓  ✗  ✗  ✓ ...✓(14)     (28%i == 0 ?)
 sum = 1 + 2 + 4 + 7 + 14 = 28
 sum(28) == n(28)  →  true          ← note: 28 itself is never added (loop stops at 14)
```

---

**My code** — runnable: [`src/basic_math/PerfectNumber.java`](../../src/basic_math/PerfectNumber.java)

```java
public boolean isPerfect(int n) {
    if (n <= 1) return false;
    int sum = 0;
    for (int i = 1; i <= n / 2; i++) {
        if (n % i == 0) sum += i;
    }
    return sum == n;
}
```

---

**Traps that bit me (quick ref).**

- Looping to `n` (not `n/2`) puts `n` itself in the sum → `sum == n` can never be true. Stop at `n/2`.

- `n <= 1` has no qualifying proper divisors → must return false before the loop.

---

`Time O(n) · Space O(1)` — edge cases: `n = 1` (→ false), `n <= 0`, `n/2` floor correctly excludes `n`.

<details>
<summary>↗ related problems (I follow Striver — open only when revisiting)</summary>

- [LC 507 · Perfect Number](https://leetcode.com/problems/perfect-number/)
- [LC 204 · Count Primes](https://leetcode.com/problems/count-primes/) — same divisor idea, sieve for speed
- [[check-for-prime]] — same `n % i == 0` test, but early-exits on the first divisor

</details>
