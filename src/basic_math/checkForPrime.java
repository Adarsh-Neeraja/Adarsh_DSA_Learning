package basic_math;

// Note: patterns/01-basic-math/prime-check.md
// Run: click "Run" above main() (needs the Extension Pack for Java).
public class checkForPrime {

    public boolean checkPrime(int n) {
        if (n <= 1)    return false;
        if (n == 2)    return true;
        if (n % 2 == 0) return false;
        for (int i = 3; i <= Math.sqrt(n); i += 2) {
            if (n % i == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        checkForPrime s = new checkForPrime();
        int[] tests = { 1, 2, 3, 9, 17, 25, 97, 0 };     // edge cases from the note
        for (int n : tests) {
            System.out.println(n + " -> " + s.checkPrime(n));
        }
        // expect: 1->false  2->true  3->true  9->false  17->true  25->false  97->true  0->false
    }
}
