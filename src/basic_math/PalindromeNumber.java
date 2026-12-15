package basic_math;

// Note: patterns/01-basic-math/palindrome-number.md
// Run: click "Run" above main() (needs the Extension Pack for Java).
public class PalindromeNumber {

    // LC 9 · Palindrome Number
    public boolean isPalindrome(int n) {
        int rev = 0, temp = n;
        while (temp > 0) {
            rev = rev * 10 + temp % 10;
            temp /= 10;
        }
        return rev == n;
    }

    public static void main(String[] args) {
        PalindromeNumber s = new PalindromeNumber();
        int[] tests = { 121, 10, 0, -121 };     // edge cases from the note
        for (int n : tests) {
            System.out.println(n + " -> " + s.isPalindrome(n));
        }
        // expect: 121->true  10->false  0->true  -121->false
    }
}
