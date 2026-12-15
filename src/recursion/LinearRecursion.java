package recursion;

// Note: patterns/03-recursion/linear-recursion.md
// Run: click "Run" above main() (needs the Extension Pack for Java).
public class LinearRecursion {

    // Factorial: f(n) = n * f(n-1)
    public int factorial(int n) {
        if (n == 0 || n == 1) return 1;
        return n * factorial(n - 1);
    }

    public static void main(String[] args) {
        LinearRecursion s = new LinearRecursion();
        int[] tests = { 4, 0, 1, 5 };      // 13 overflows int (see note)
        for (int n : tests) {
            System.out.println(n + "! = " + s.factorial(n));
        }
        // expect: 4!=24  0!=1  1!=1  5!=120
    }
}
