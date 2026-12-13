# Java for DSA

Only what DSA actually uses. Add a row every time I hit a syntax wall.

## Collections — the five that matter
| need | use | not |
|---|---|---|
| growable list | `ArrayList<Integer>` | arrays when size is unknown |
| stack **and** queue | `ArrayDeque<Integer>` (`push/pop/offer/poll`) | `Stack`, `LinkedList` — both slower |
| set membership | `HashSet<Integer>` | repeated `list.contains()` (O(n)) |
| counting | `HashMap<Character,Integer>` + `getOrDefault(k,0)` | manual null checks |
| k-smallest / k-largest | `PriorityQueue<>((a,b) -> b - a)` for max-heap | sorting the whole thing |

## Traps that have bitten me
- **`int` overflow** in `(lo + hi) / 2` → use `lo + (hi - lo) / 2`.
- **`Integer` with `==`** compares references above 127 → always `.equals()` or unbox to `int`.
- **`s += c` in a loop** is O(n²) because String is immutable → `StringBuilder`.
- **`cur.remove(int)`** on a `List<Integer>` removes by *index*, not by value. Use `remove(Integer.valueOf(x))` for value.
- **Shared mutable list** passed down a recursion → store `new ArrayList<>(cur)`, never `cur`.

## Boilerplate
```java
int[] a = new int[n];                      Arrays.fill(a, -1);
int[][] g = new int[n][m];                 Arrays.sort(a);               // primitives: no comparator allowed
Integer[] b = {3,1,2};                     Arrays.sort(b, (x,y) -> y-x); // boxed: comparator ok
List<List<Integer>> res = new ArrayList<>();
char[] cs = s.toCharArray();               String back = new String(cs);
```
