package basic_math;

// Note: patterns/01-basic-math/armstrong-number.md
// Run: click "Run" above main() (needs the Extension Pack for Java).
public class ArmstrongNumber {

    // Armstrong / narcissistic number
    public boolean isArmstrong(int n) {
        if (n < 0) return false;          // log10 breaks on 0/negatives
        if (n == 0) return true;
        int armst_num = 0, temp = n;
        int power = (int) Math.floor(Math.log10(n)) + 1;
        while (temp > 0) {
            armst_num += Math.pow(temp % 10, power);
            temp /= 10;
        }
        return n == armst_num;
    }

    public static void main(String[] args) {
        ArmstrongNumber s = new ArmstrongNumber();
        int[] tests = { 153, 5, 9474, 123, 0 };   // edge cases from the note
        for (int n : tests) {
            System.out.println(n + " -> " + s.isArmstrong(n));
        }
        // expect: 153->true  5->true  9474->true  123->false  0->true
    }
}
