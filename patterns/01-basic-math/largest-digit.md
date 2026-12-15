# Largest Digit

> **When I reach for it** — find a single-digit extreme (max/min digit) or scan digits for any property.
> **Core move** — peel `n % 10`, compare against the running extreme, drop it with `n /= 10`.

---

## Largest Digit in a Number

`solved 15 Dec · review 16 Dec → 22 Dec → 14 Jan`

**Problem.** Given a number `n`, return its largest decimal digit.

**How I solved it.** Peel digits one at a time with `% 10`; keep the biggest seen in `largest`; shift down with `/ 10` until nothing's left.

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

**🐞 Where I slipped → fix.**
- — clean run this time. One genuine trap to remember: `while (n > 0)` skips negatives entirely (returns the `0` seed), and `n = 0` returns `0`. If negatives are in scope, take `n = Math.abs(n)` first.

**Why it works.** Seeding `largest = 0` is safe because every digit is `0..9`, so the first real digit either beats `0` or ties it. Each iteration isolates the ones digit, then `/10` promotes the next digit into that slot.

`Time O(log₁₀ n) · Space O(1)` — edge cases: negatives (loop skipped), `n = 0`, single digit, all-same digits.

<details>
<summary>↗ related problems (I follow Striver — open only when revisiting)</summary>

- Smallest digit — same loop, seed `9` and take `min`
- [[reverse-number]] — same digit-peeling loop, different accumulator

</details>
