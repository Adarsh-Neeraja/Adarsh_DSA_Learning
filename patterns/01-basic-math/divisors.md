# Divisor Enumeration

> **When I reach for it** — sum/count/test divisors or factors: perfect, abundant, deficient numbers, prime check.
> **Core move** — walk `i` only up to `n/2` (proper divisors) or `√n` (all divisors), test `n % i == 0`.

---

## Perfect Number · LC 507

`solved 15 Dec · review 16 Dec → 22 Dec → 14 Jan`

**Problem.** Return true if `n` equals the sum of its *proper* divisors (all divisors except `n` itself). e.g. `28 = 1+2+4+7+14`.

**How I solved it.** Guard `n <= 1` (no proper divisors that sum to it). Then add every `i` from `1` to `n/2` that divides `n`, and check the sum equals `n`.

**My code** — runnable: [`src/basic_math/Divisors.java`](../../src/basic_math/Divisors.java)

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

**🐞 Where I slipped → fix.**
- First instinct was to loop `i` all the way to `n`. That's not just slow — `i == n` divides `n`, so `n` lands in `sum` and `sum == n` can never hold for a genuine perfect number. Stopping at `n/2` is both the correctness fix (exclude `n` itself) and the speed fix: the largest proper divisor of `n` is at most `n/2`.

**Why it works.** Any divisor `i > n/2` (other than `n`) would need a co-divisor `< 2`, impossible — so no proper divisor is skipped. Could be pushed to `O(√n)` by adding both `i` and `n/i` for each divisor pair.

`Time O(n) · Space O(1)` — edge cases: `n = 1` (→ false), `n <= 0`, `n/2` floor correctly excludes `n`.

<details>
<summary>↗ related problems (I follow Striver — open only when revisiting)</summary>

- [LC 507 · Perfect Number](https://leetcode.com/problems/perfect-number/)
- [LC 204 · Count Primes](https://leetcode.com/problems/count-primes/) — same divisor idea, sieve for speed
- Count/print all divisors — the `√n` pairing optimization

</details>
