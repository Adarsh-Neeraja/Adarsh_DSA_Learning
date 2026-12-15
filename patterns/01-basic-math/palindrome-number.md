# Palindrome Number · LC 9

`solved 14 Dec · review 15 Dec → 21 Dec → 13 Jan`

> **Pattern** — Reverse a Number (digit peeling)
> **Reach for it when** — reverse digits, check a palindrome, or sum/count digits.
> **Core move** — peel the last digit with `% 10`, drop it with `/ 10`, rebuild via `rev = rev*10 + digit`.

---

**Problem.** Given an integer `n`, return true if it reads the same forwards and backwards.

---

**How my thinking went.**

1. **First instinct.** Turn `n` into a string, two-pointer compare ends. Works, but it feels like cheating for a math warm-up and allocates — I wanted pure arithmetic.

2. **The insight — rebuild the number reversed.** Peel the last digit with `% 10`, push it onto `rev` with `rev = rev*10 + digit` (the `*10` shifts everything already stored left, the new digit lands in the ones place), drop it with `/ 10`. If `rev == n` at the end, it's a palindrome.

3. **Trap → negatives, but it solved itself.** `-121` isn't a palindrome (the `-` only sits in front). I was about to special-case it, then saw `while (temp > 0)` skips the loop for negatives, leaving `rev = 0`, and `0 == -121` is false → negatives return false **for free**. So I keep `> 0`, *not* `!= 0` (which would make `-121` look palindromic).

4. **Landed on.** The one loop + `rev == n`, no string, no extra space.

---

**See it on a testcase.**

```
n = 121
                 rev
 peel 1 →  rev = 0*10 + 1   =    1
 peel 2 →  rev = 1*10 + 2   =   12
 peel 1 →  rev = 12*10 + 1  =  121
 rev(121) == n(121)  →  true
```

---

**My code** — runnable: [`src/basic_math/PalindromeNumber.java`](../../src/basic_math/PalindromeNumber.java)

```java
public boolean isPalindrome(int n) {
    int rev = 0, temp = n;
    while (temp > 0) {
        rev = rev * 10 + temp % 10;
        temp /= 10;
    }
    return rev == n;
}
```

---

**Traps that bit me (quick ref).**

- Loop guard must be `temp > 0`, not `temp != 0` — the `> 0` is what makes negatives return false for free.

- `int rev` can overflow for huge inputs — LC 9's range is fine, but LC 7 Reverse Integer needs `long` + a clamp.

---

`Time O(log₁₀ n) · Space O(1)` — edge cases: `10` (trailing zero → false), `0` (loop skipped → true), negatives.

<details>
<summary>↗ related problems (I follow Striver — open only when revisiting)</summary>

- [LC 7 · Reverse Integer](https://leetcode.com/problems/reverse-integer/) — same loop, must handle overflow
- [LC 9 · Palindrome Number](https://leetcode.com/problems/palindrome-number/)
- [[armstrong-number]] — same peel loop, different accumulator

</details>
