# Digit-Power Sum — Armstrong check

`Pattern 01 · Basic Math`  ·  solved 15 Dec  ·  review **16 Dec → 22 Dec → 14 Jan**

---

## 🎯 How I know it's this

> *"Armstrong number"* · *"sum of each digit raised to the power…"* · *"narcissistic number"*

- peel every digit, apply **the same function** to each, **accumulate**, compare to `n`
  - here the function is `digit ^ (number of digits)`
- I need the **digit count** up front → `floor(log10(n)) + 1`

> Same peel loop as [reverse a number](reverse-number.md), but I *sum f(digit)* instead of *building a new number*.

---

## 💡 Idea

Count the digits once, then fold each digit's power into a running sum.

```
power = floor(log10(n)) + 1          // how many digits
sum  += (digit) ^ power              // for each peeled digit
return sum == n
```

---

## 🔁 Trace — `n = 153`

```
 power = floor(log10 153) + 1 = 2 + 1 = 3

 peel   term            sum
 ──────────────────────────
  3     3^3 = 27         27
  5     5^3 = 125       152
  1     1^3 = 1         153
 ──────────────────────────
 sum (153) == n (153)  →  true  ✅
```

---

## ✅ Reference solution

```java
public boolean isArmstrong(int n) {
    int sum = 0, temp = n;
    int power = (int) Math.floor(Math.log10(n)) + 1;   // digit count
    while (temp > 0) {
        int d = temp % 10;
        sum += (int) Math.pow(d, power);
        temp /= 10;
    }
    return n == sum;
}
```

---

## 🐞 Bugs waiting here

**01 · `log10` of 0 (or negative)**
`Math.log10(0)` is `-Infinity` → `power` becomes a huge negative int, loop logic breaks. `n <= 0` never had a valid digit count. Special-case `n == 0` (it's trivially Armstrong) and reject negatives.
→ *symptom:* `0` or `-153` crash / return wrong, while `153` is fine.

**02 · `Math.pow` returns a `double`**
It computes in floating point, so `Math.pow(5,3)` can come back as `124.99999…`; the `(int)` cast then **truncates to 124**. For big digits/powers this silently loses 1. Safer: an integer power loop (`for … r *= d`).
→ *symptom:* a known Armstrong number occasionally reported `false` for no visible reason.

---

## 🧪 Tests that matter

| input  | expect | why it's in the list                                  |
| :----- | :----- | :---------------------------------------------------- |
| `153`  | `true` | classic 3-digit Armstrong                             |
| `9474` | `true` | 4-digit — stresses the `Math.pow` precision (Bug 02)  |
| `123`  | `false`| plain non-Armstrong                                   |
| `5`    | `true` | single digit — `5^1 == 5`, power must be `1`          |
| `0`    | `true` | **`log10(0)` trap** (Bug 01) — needs its own guard    |

---

## ⏱ Complexity

| | value | why |
| :-- | :-- | :-- |
| **Time**  | `O(log₁₀ n)` | one pass, once per digit |
| **Space** | `O(1)`       | a sum + a counter        |

---

## → Next

- [Reverse a Number](reverse-number.md) — same peel loop, builds a number instead
- [LC 202 · Happy Number](https://leetcode.com/problems/happy-number/) — peel + sum of squares, with cycle detection
- [LC 9 · Palindrome Number](https://leetcode.com/problems/palindrome-number/) — peel + rebuild
