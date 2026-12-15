# Reverse a Number

> **When I reach for it** — reverse the digits, check a palindrome, or sum/count digits.
> **Core move** — peel the last digit with `% 10`, drop it with `/ 10`, rebuild via `rev = rev*10 + digit`.

---

## Palindrome Number · LC 9

`solved 14 Dec · review 15 Dec → 21 Dec → 13 Jan`

**Problem.** Given an integer `n`, return true if it reads the same forwards and backwards.

**How I solved it.** Reversed the whole number digit by digit into `rev`, then compared `rev == n`. No string conversion.

**My code** — runnable: [`src/basic_math/ReverseNumber.java`](../../src/basic_math/ReverseNumber.java)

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

**🐞 Where I slipped → fix.**
- Keep the condition `temp > 0`, not `temp != 0`. With `> 0`, a negative `n` skips the loop, `rev` stays `0`, and `0 == n` is false — so negatives correctly return false for free. Switching to `!= 0` would make `-121` look like a palindrome.
- `int rev` can overflow for very large numbers (fine for LC 9's range, but LC 7 Reverse Integer needs `long` + a clamp).

**Why it works.**

```
n = 121
 peel 1 → rev = 0*10 + 1  =   1
 peel 2 → rev = 1*10 + 2  =  12
 peel 1 → rev = 12*10 + 1 = 121
 rev (121) == n (121) → true
```

The `*10` shifts every stored digit left; the fresh digit lands in the ones place.

`Time O(log₁₀ n) · Space O(1)` — edge cases: `10` (trailing zero → false), `0` (loop skipped → true), negatives.

<details>
<summary>↗ related problems (I follow Striver — open only when revisiting)</summary>

- [LC 7 · Reverse Integer](https://leetcode.com/problems/reverse-integer/) — same loop, must handle overflow
- [LC 9 · Palindrome Number](https://leetcode.com/problems/palindrome-number/)

</details>
