# Prime Check (Trial Division)

> **When I reach for it** — test if a single number is prime, or as the inner test for a prime sieve / factorization.
> **Core move** — rule out `≤1`, handle `2`, drop all evens, then trial-divide by **odd** `i` only up to `√n`. First divisor found ⇒ not prime.

---

## Check for Prime

`solved 15 Dec · review 16 Dec → 22 Dec → 14 Jan`

**Problem.** Return true if `n` is prime (divisible only by `1` and itself).

**How I solved it.** Short-circuit the easy cases (`n <= 1` false, `2` true, any other even false), then test only odd divisors from `3` up to `√n`. If none divides `n`, it's prime.

**My code** — runnable: [`src/basic_math/checkForPrime.java`](../../src/basic_math/checkForPrime.java)

```java
public boolean checkPrime(int n) {
    if (n <= 1)     return false;
    if (n == 2)     return true;
    if (n % 2 == 0) return false;
    for (int i = 3; i <= Math.sqrt(n); i += 2) {
        if (n % i == 0) return false;
    }
    return true;
}
```

**🐞 Where I slipped → fix.**
- — clean run this time. Worth noting: `i <= Math.sqrt(n)` recomputes a `double` square root every iteration. The common swap is `i * i <= n` — no floating point, and since `i ≤ √n` the product `i*i` can't overflow here. Both are correct; `i*i <= n` is the tidier habit.

**Why it works.** If `n` has a divisor `d > √n`, it must have a matching co-divisor `n/d < √n`, which the loop would already have caught — so checking up to `√n` is enough. Skipping even `i` after handling `2` halves the work, since no even `> 2` can divide a number that already failed `n % 2 == 0`.

```
n = 37, √37 ≈ 6.08
 i=3 → 37%3 ≠ 0
 i=5 → 37%5 ≠ 0
 (i=7 > 6.08, stop) → prime
```

`Time O(√n) · Space O(1)` — edge cases: `n = 1` (false), `n = 2` (only even prime), perfect squares like `25`/`49` (caught at `i = √n`), `n <= 0`.

<details>
<summary>↗ related problems (I follow Striver — open only when revisiting)</summary>

- [LC 204 · Count Primes](https://leetcode.com/problems/count-primes/) — Sieve of Eratosthenes when you need *all* primes ≤ n
- [[divisors]] — same `n % i == 0` test, but enumerates every divisor instead of early-exiting

</details>
