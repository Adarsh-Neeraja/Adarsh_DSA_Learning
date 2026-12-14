# Linear Recursion — `f(n) = n ∘ f(n-1)`

`Pattern 03 · Recursion`  ·  solved 15 Dec  ·  review **16 Dec → 22 Dec → 14 Jan**

---

## 🎯 How I know it's this

> *"compute n!"* · *"sum of first n"* · *"n-th term defined by the one before it"*

- the answer for `n` is **one operation** on the answer for `n-1`
  - a single self-call, shrinking `n` by 1 each time → a straight chain, not a tree
- there's a smallest `n` I can answer outright → that's the **base case**

> One choice per level, not two (that would be [take/skip](take-skip-subsets.md)). Depth `n`, width 1.

---

## 💡 Idea

Trust the recursion to hand back `f(n-1)`, then do the one combining step.

```
factorial(n) = n * factorial(n-1),   factorial(0) = factorial(1) = 1
```

---

## 🔁 Trace — `factorial(4)`

```
 fact(4) = 4 * fact(3)                      ← winding down (push stack)
           fact(3) = 3 * fact(2)
                     fact(2) = 2 * fact(1)
                               fact(1) = 1  ← base case, stop
                     fact(2) = 2 * 1  = 2   ← unwinding (pop stack)
           fact(3) = 3 * 2  = 6
 fact(4) = 4 * 6  = 24
```

Nothing multiplies until the base case is hit; the real work happens on the way **up**.

---

## ✅ Reference solution

```java
public int factorial(int n) {
    if (n == 0 || n == 1) return 1;   // base case
    return n * factorial(n - 1);      // shrink toward it
}
```

---

## 🐞 Bugs waiting here

**01 · Base case that never triggers**
If `n < 0` (or you only check `n == 1`, not `0`), `n` sails past the base and recurses forever → `StackOverflowError`. Guard with `n <= 1`, or validate the input.
→ *symptom:* `StackOverflowError`, not a wrong number.

**02 · Silent int overflow**
`13!` is `6227020800`, past `2^31−1`. `int` wraps to a garbage/negative value with no error. Use `long` (good to `20!`) or `BigInteger` beyond.
→ *symptom:* right for small `n`, suddenly negative/garbage at `n = 13`.

---

## 🧪 Tests that matter

| input | expect | why it's in the list                              |
| :---- | :----- | :------------------------------------------------ |
| `4`   | `24`   | the happy path, shows winding + unwinding         |
| `1`   | `1`    | base case directly                                |
| `0`   | `1`    | **0! = 1** — the base case I always forget to add |
| `13`  | ⚠      | overflows `int` (Bug 02) — needs `long`           |
| `-3`  | ⚠      | no valid base reached (Bug 01) — must guard       |

---

## ⏱ Complexity

| | value | why |
| :-- | :-- | :-- |
| **Time**  | `O(n)` | one call per level, `n` levels    |
| **Space** | `O(n)` | call stack `n` frames deep (not tail-optimized in Java) |

---

## → Next

- [LC 50 · Pow(x, n)](https://leetcode.com/problems/powx-n/) — same chain, halve `n` for `O(log n)`
- [LC 509 · Fibonacci Number](https://leetcode.com/problems/fibonacci-number/) — two self-calls → a tree, memoize it
- [Take / Skip subsets](take-skip-subsets.md) — when each level has **two** choices
