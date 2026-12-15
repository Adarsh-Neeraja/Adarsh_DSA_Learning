package basic_math;

// Note: patterns/01-basic-math/fast-exponentiation.md
// Run: click "Run" above main() (needs the Extension Pack for Java).
public class FastExponentiation {

    // LC 50 · Pow(x, n) — iterative binary exponentiation (my code, with the return-ans fix)
    public double myPow(double x, int n) {
        double ans = 1;
        if (n < 0) {
            n = -(n + 1);   // avoid overflow: -(MIN_VALUE+1) fits in int
            x = 1 / x;
            ans = ans * x;  // pays back the "+1" subtracted above
        }
        if (n == 0) {
            return ans;     // NOT `return 1` — that dropped the 1/x for n == -1
        }
        while (n > 0) {
            if (n % 2 == 1) { n = n - 1; ans = ans * x; }
            else            { n = n / 2; x = x * x;     }
        }
        return ans;
    }

    // Final solution that clears the precision case: recursive divide & conquer.
    public double myPowStable(double x, int n) {
        long N = n;                      // widen FIRST, so -N can't overflow
        if (N < 0) { x = 1 / x; N = -N; }
        return fastPow(x, N);
    }

    private double fastPow(double x, long n) {
        if (n == 0) return 1.0;
        double half = fastPow(x, n / 2);
        if (n % 2 == 0) return half * half;     // square the RESULT, not x
        else            return half * half * x;
    }

    public static void main(String[] args) {
        FastExponentiation s = new FastExponentiation();

        System.out.println(s.myPow(2, 10));                 // expect: 1024.0
        System.out.println(s.myPow(2, -2));                 // expect: 0.25
        System.out.println(s.myPow(2, -1));                 // expect: 0.5  (the bug case)
        System.out.println(s.myPow(2, 0));                  // expect: 1.0
        System.out.println(s.myPow(2, Integer.MIN_VALUE));  // expect: 0.0  (underflow, no crash)

        // precision case: iterative drifts, recursive stays within 1e-5 of 191.0637...
        double x = -0.9999999968539456;
        int n = -1669585506;
        System.out.println(s.myPow(x, n));        // expect: ~191.0637 (iterative, slightly off)
        System.out.println(s.myPowStable(x, n));  // expect: ~191.0637 (recursive, within tolerance)
    }
}
