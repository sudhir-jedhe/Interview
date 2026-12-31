# Method 1: The String Concatenation Trick ($\mathcal{O}(N)$ Time)

### Method 1: The String Concatenation Trick ($\mathcal{O}(N)$ Time)

#### The Intuition

If `s` is made up of a repeating pattern (e.g., `s = "abcabc"` made of `"abc"`), then doubling `s` to form `s + s` yields:

$$\text{"abcabcabcabc"}$$

If you remove the **first** and **last** characters from `s + s`, the original string `s` will still appear as a substring inside the remaining string if and only if `s` consists of a repeated substring!

#### Why It Works

Let $s = P + P + \dots + P$ ($k$ times, where $k \ge 2$).

* $s + s = P \dots P \ (+ \text{middle border} +) \ P \dots P$
* Removing the first and last character prevents matching $s$ at index $0$ or index $N$.
* If $s$ is periodic, the overlapping segments created in the middle will reconstruct $s$.

```javascript
/**
 * String Concatenation Trick
 * Time Complexity: O(N)
 * Auxiliary Space: O(N)
 */
function repeatedSubstringPatternConcat(s) {
  // Double string, remove head and tail, then search for s
  return (s + s).slice(1, -1).includes(s);
}

// Verification
console.log(repeatedSubstringPatternConcat("abab"));   // true
console.log(repeatedSubstringPatternConcat("aba"));    // false
console.log(repeatedSubstringPatternConcat("abcabc")); // true

```

---

