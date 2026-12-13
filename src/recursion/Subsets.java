package recursion;

import java.util.*;

/** LC 78 — all subsets via take/skip recursion.  See patterns/03-recursion/take-skip-subsets.html */
public class Subsets {

    static void helper(int[] nums, int i, List<Integer> cur, List<List<Integer>> res) {
        if (i == nums.length) {
            res.add(new ArrayList<>(cur));   // COPY — storing `cur` itself aliases every answer
            return;
        }
        cur.add(nums[i]);                    // take
        helper(nums, i + 1, cur, res);
        cur.remove(cur.size() - 1);          // UNDO — without this, skip inherits the take
        helper(nums, i + 1, cur, res);       // skip
    }

    public static List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        helper(nums, 0, new ArrayList<>(), res);
        return res;
    }

    public static void main(String[] args) {
        for (int[] t : new int[][]{{1, 2, 3}, {}, {7}, {2, 2}})
            System.out.println(Arrays.toString(t) + " -> " + subsets(t));
    }
}
