# Reverse a Number — `rev*10 + digit`

`Pattern 01 · Basic Math`  ·  solved 14 Dec  ·  review **15 Dec → 21 Dec → 13 Jan**

---

## 🎯 How I know it's this

> *"reverse the digits"* · *"is it a **palindrome**"* · *"sum / count of digits"*

- I need to walk digits **right-to-left** and rebuild a number
  - pair `temp % 10` (peel last digit) with `temp /= 10` (drop it)

> **Palindrome** = reverse the whole number, then check `rev == n`. No strings needed.

---

## 💡 Idea

Peel the last digit with `% 10`, shove it onto `rev` as a new units place:

```
rev = rev * 10 + digit
```

Each digit already in `rev` slides up one place.

---

## 🔁 Trace — `n = 121`

```
 step   peel   rev  = rev*10 + digit      rev
 ────────────────────────────────────────────
  1      1      0   =   0*10 + 1    →       1
  2      2      1   =   1*10 + 2    →      12
  3      1     12   =  12*10 + 1    →     121
 ────────────────────────────────────────────
 rev (121) == n (121)  →  true  ✅
```

The `*10` is what shifts every stored digit left; the fresh digit lands in the ones place.

---

## ✅ Reference solution

```java
public boolean isPalindrome(int n) {
    int rev = 0, temp = n;
    while (temp > 0) {          // note: > 0, not != 0  (see Bug 02)
        rev = rev * 10 + temp % 10;
        temp /= 10;
    }
    return rev == n;
}
```

---

## 🐞 Bugs waiting here

> Neither bit my `121` run, but they strike the moment inputs get real.

**01 · Overflow on a big reverse**
`int rev` silently wraps past `2^31 − 1`. Reversing `1463847412` overflows mid-loop → garbage. Fine for LC 9's constraints, but **LC 7 Reverse Integer** needs `long` + clamp, or reverse only *half* the digits.
→ *symptom:* correct for small cases, wrong / negative for huge inputs.

**02 · Negatives slip through the guard**
`while (temp > 0)` quietly does double duty: for `n < 0` the loop never runs, `rev` stays `0`, so `0 == n` is false — negatives return false **for free**. Switch to `temp != 0` and you lose that; a lone `-121` would then look palindromic.
→ *symptom:* `-121` reported as palindrome after a "harmless" condition tweak.

---

## 🧪 Tests that matter

| input  | expect | why it's in the list                                   |
| :----- | :----- | :----------------------------------------------------- |
| `121`  | `true` | odd length, the happy path                             |
| `123`  | `false`| plain non-palindrome                                   |
| `10`   | `false`| **trailing zero** — `rev` becomes `1`, loses leading 0 |
| `0`    | `true` | `temp > 0` skips the loop, `rev = 0`, `0 == 0` holds   |
| `-121` | `false`| **negative** — caught by the `> 0` guard (Bug 02)      |

---

## ⏱ Complexity

| | value | why |
| :-- | :-- | :-- |
| **Time**  | `O(log₁₀ n)` | one pass, once per digit |
| **Space** | `O(1)`       | two int accumulators     |

---

## → Next

- [LC 9 · Palindrome Number](https://leetcode.com/problems/palindrome-number/) — this exact check
- [LC 7 · Reverse Integer](https://leetcode.com/problems/reverse-integer/) — same loop, **must** handle overflow
- [LC 258 · Add Digits](https://leetcode.com/problems/add-digits/) — digit peeling, no reverse
