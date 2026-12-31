# Method 1: The Stack Approach (Greedy & Intuitive)

### Method 1: The Stack Approach (Greedy & Intuitive)

#### Concept

To get the lexicographically smallest number, we want smaller digits as early as possible.

1. Iterate through numbers `1` to `N + 1`.
2. Push each number onto a **stack**.
3. Whenever we encounter an `'I'` (or reach the end of the string), we pop **all** elements from the stack and append them to our result string.

When we hit a sequence of `'D'`s, numbers accumulate on the stack. Reversing them upon reaching an `'I'` automatically turns the `'D'` sequence into a decreasing chain of digits!

#### Code Implementation

```javascript
/**
 * Stack-based approach
 * Time Complexity: O(N)
 * Space Complexity: O(N)
 */
function smallestNumber(pattern) {
  const result = [];
  const stack = [];

  // Iterate from 1 up to pattern.length + 1
  for (let i = 0; i <= pattern.length; i++) {
    // Push the next available digit (1-indexed)
    stack.push(i + 1);

    // If we hit 'I' or reach the end, flush the stack
    if (i === pattern.length || pattern[i] === 'I') {
      while (stack.length > 0) {
        result.push(stack.pop());
      }
    }
  }

  return result.join('');
}

// --- Test Cases ---
console.log(smallestNumber("IIIDIDDD")); // Output: "123549876"
console.log(smallestNumber("DDD"));      // Output: "4321"

```

---

