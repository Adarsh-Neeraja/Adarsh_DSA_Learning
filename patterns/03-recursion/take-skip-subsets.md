# Take / Skip — Subsets & Subsequences

`Pattern 03 · Recursion`  ·  solved 13 Dec  ·  review **14 Dec → 20 Dec → 12 Jan**

---

## 🎯 How I know it's this

> *"generate **all** possible…"* · *"print every subsequence"* · *"all subsets"*

- every element has an independent **include-or-exclude** choice
  - binary recursion tree, `2^n` leaves

> If it asks for a **count** or the **best** one instead of all of them, this is only the brute force — go looking for **DP**.

---

## 💡 Idea

At index `i`: **take** it and recurse, **undo the take**, recurse **skip**. Record when `i` hits the end.

```java
void solve(int i, int[] a, List<Integer> cur, List<List<Integer>> res) {
    if (i == a.length) { res.add(new ArrayList<>(cur)); return; }  // Bug 02
    cur.add(a[i]);                 // take
    solve(i + 1, a, cur, res);
    cur.remove(cur.size() - 1);    // UNDO  — Bug 01
    solve(i + 1, a, cur, res);     // skip
}
```

---

## 🌳 The recursion tree — `[1,2,3]`

```
                       i=0, cur=[]
                 take 1 /        \ skip 1
             i=1 [1]                i=1 []
          t2 /    \ s2           t2 /    \ s2
     [1,2]         [1]       [2]         []
    t3/  \s3     t3/ \s3   t3/ \s3     t3/ \s3
 [1,2,3][1,2] [1,3][1]  [2,3][2]    [3]    []     ← 8 leaves = 2^3
```

Each **leaf** is one recorded subset. The shrink of `cur` on the way back up *is* the undo line.

---

## 🐞 The two bugs I actually hit

> Different bugs, different symptoms. I conflated them and lost 30 minutes.

**01 · Missing the undo**
`cur` is **one object** shared by every call in the tree. Without `cur.remove(cur.size()-1)` the skip branch still carries what the take branch added — so every path accumulates everything.
→ *symptom:* right **count** of answers, wrong **contents**.

**02 · Stored the live reference**
`res.add(cur)` instead of `res.add(new ArrayList<>(cur))`. All 8 entries point at the **same object**, so every later mutation rewrites answers already saved.
→ *symptom:* all entries **identical**.

```
✗ broken:  [[1,2,3,3,2,3,3], [1,2,3,3,2,3,3], … ×8 identical]
✓ fixed :  [1,2,3] → n=8  [[1,2,3],[1,2],[1,3],[1],[2,3],[2],[3],[]]
```

---

## 🧪 Tests that matter

| input   | expect   | why it's in the list                                 |
| :------ | :------- | :--------------------------------------------------- |
| `[1,2,3]` | `8`    | sanity — must be exactly `2^n`                       |
| `[]`    | `[[ ]]`  | the empty set has **one** subset, not zero. Easy crash. |
| `[7]`   | `2`      | smallest real case                                   |
| `[2,2]` | `4`      | proves this does **not** dedupe — LC 90 needs sort + skip-equal |

---

## ⏱ Complexity

| | value | why |
| :-- | :-- | :-- |
| **Time**  | `O(2^n · n)` | `2^n` leaves × `O(n)` to copy each |
| **Space** | `O(n)`       | recursion depth; output doesn't count |

---

## → Next

- [LC 90 · Subsets II](https://leetcode.com/problems/subsets-ii/) — dedupe
- [LC 46 · Permutations](https://leetcode.com/problems/permutations/) — same undo discipline
- [LC 39 · Combination Sum](https://leetcode.com/problems/combination-sum/)
