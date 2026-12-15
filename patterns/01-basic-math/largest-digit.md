# Largest Digit · basic math

`solved 15 Dec · review 16 Dec → 22 Dec → 14 Jan`

> **Pattern** — Digit Scan (peel + track extreme)
> **Reach for it when** — find a single-digit extreme (max/min digit) or scan digits for any property.
> **Core move** — peel `n % 10`, compare against the running extreme, drop it with `n /= 10`.

---

**Problem.** Given a number `n`, return its largest decimal digit.

---

**How my thinking went.**

1. **First instinct.** Same peel loop as every digit problem — isolate the ones digit with `% 10`, then `/ 10` to promote the next digit down into that slot.

2. **Track the max.** Keep `largest`, update it whenever the peeled digit beats it.

3. **Seeding `largest`.** Seed `0`: every digit is `0..9`, so the first real digit either beats `0` or ties it — safe, no need to seed with the first digit specially.

4. **Trap → negatives / zero.** `while (n > 0)` skips negatives entirely and returns the `0` seed; `n = 0` also returns `0`. Clean run this time, but if negatives are ever in scope, take `n = Math.abs(n)` first.

5. **Landed on.** Peel, compare, shift — one pass.

---

**See it on a testcase.**

```
n = 2736
                        largest
 peel 6 →  6 > 0   →      6
 peel 3 →  3 < 6   →      6
 peel 7 →  7 > 6   →      7
 peel 2 →  2 < 7   →      7
 n = 0, stop        →  largest = 7
```

---

**My code** — runnable: [`src/basic_math/LargestDigit.java`](../../src/basic_math/LargestDigit.java)

```java
public int largestDigit(int n) {
    int largest = 0;
    while (n > 0) {
        int digit = n % 10;
        if (digit > largest) largest = digit;
        n = n / 10;
    }
    return largest;
}
```

---

**Traps that bit me (quick ref).**

- — clean run this time. One to remember: `while (n > 0)` skips negatives (returns the `0` seed) — `Math.abs(n)` first if negatives are in scope.

---

`Time O(log₁₀ n) · Space O(1)` — edge cases: negatives (loop skipped), `n = 0`, single digit, all-same digits.

<details>
<summary>↗ related problems (I follow Striver — open only when revisiting)</summary>

- Smallest digit — same loop, seed `9` and take `min`
- [[palindrome-number]] — same digit-peeling loop, different accumulator

</details>
