package basic_math;

// Note: patterns/01-basic-math/largest-digit.md
// Run: click "Run" above main() (needs the Extension Pack for Java).
public class LargestDigit {

    // Largest decimal digit in n
    public int largestDigit(int n) {
        int largest = 0;
        while (n > 0) {
            int digit = n % 10;
            if (digit > largest) largest = digit;
            n = n / 10;
        }
        return largest;
    }

    public static void main(String[] args) {
        LargestDigit s = new LargestDigit();
        int[] tests = { 2736, 9, 1111, 0 };     // edge cases from the note
        for (int n : tests) {
            System.out.println(n + " -> " + s.largestDigit(n));
        }
        // expect: 2736->7  9->9  1111->1  0->0
    }
}
