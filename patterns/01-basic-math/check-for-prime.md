# Check for Prime · basic math

`solved 15 Dec · review 16 Dec → 22 Dec → 14 Jan`

> **Pattern** — Trial Division
> **Reach for it when** — test if a single number is prime, or as the inner test for a sieve / factorization.
> **Core move** — rule out `≤1`, handle `2`, drop evens, then trial-divide by **odd** `i` only up to `√n`. First divisor ⇒ not prime.

---

**Problem.** Return true if `n` is prime (divisible only by `1` and itself).

---

**How my thinking went.**

1. **First instinct (brute).** Try every `i` from `2` to `n-1`; if any divides `n`, not prime. Correct but `O(n)`.

2. **Insight → stop at `√n`.** If `n` has a divisor `d > √n`, it must pair with a co-divisor `n/d < √n` that the loop already saw. So checking up to `√n` catches every composite — `O(√n)`.

3. **Insight → skip evens.** Handle `2` explicitly (the only even prime), reject all other evens up front, then step `i` by 2 from `3`. No even `> 2` can divide a number that already passed `n % 2 != 0`, so testing them is wasted work — halve it.

4. **Guard small cases.** `n <= 1` → false, `n == 2` → true.

5. **Landed on.** Guards, then odd trial division `3..√n`. Clean run.

---

**See it on a testcase.**

```
n = 37     √37 ≈ 6.08
 i = 3  →  37 % 3 ≠ 0
 i = 5  →  37 % 5 ≠ 0
 i = 7  →  7 > 6.08, stop
 no divisor found  →  prime
```

---

**My code** — runnable: [`src/basic_math/CheckForPrime.java`](../../src/basic_math/CheckForPrime.java)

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

---

**Traps that bit me (quick ref).**

- — clean run this time. `i <= Math.sqrt(n)` recomputes a `double` root each step; the tidier habit is `i * i <= n` (no float, and `i*i` can't overflow since `i ≤ √n`).

---

`Time O(√n) · Space O(1)` — edge cases: `n = 1` (false), `n = 2` (only even prime), perfect squares like `25`/`49` (caught at `i = √n`), `n <= 0`.

<details>
<summary>↗ related problems (I follow Striver — open only when revisiting)</summary>

- [LC 204 · Count Primes](https://leetcode.com/problems/count-primes/) — Sieve of Eratosthenes when you need *all* primes ≤ n
- [[perfect-number]] — same `n % i == 0` test, but enumerates every divisor instead of early-exiting

</details>
