package basic_math;

// Note: patterns/01-basic-math/perfect-number.md
// Run: click "Run" above main() (needs the Extension Pack for Java).
public class PerfectNumber {

    // LC 507 · Perfect Number
    public boolean isPerfect(int n) {
        if (n <= 1) return false;
        int sum = 0;
        for (int i = 1; i <= n / 2; i++) {
            if (n % i == 0) sum += i;
        }
        return sum == n;
    }

    public static void main(String[] args) {
        PerfectNumber s = new PerfectNumber();
        int[] tests = { 6, 28, 12, 1, 0 };     // edge cases from the note
        for (int n : tests) {
            System.out.println(n + " -> " + s.isPerfect(n));
        }
        // expect: 6->true  28->true  12->false  1->false  0->false
    }
}
