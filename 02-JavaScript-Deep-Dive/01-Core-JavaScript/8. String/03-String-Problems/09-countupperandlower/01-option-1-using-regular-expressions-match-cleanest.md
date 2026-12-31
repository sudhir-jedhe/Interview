# Option 1: Using Regular Expressions (match) — Cleanest & Fastest

### Option 1: Using Regular Expressions (`match`) — Cleanest & Fastest

The `match()` method paired with regex is the most concise way to pull out and count matching letters.

```javascript
function countUpperAndLower(str) {
  // [A-Z] matches uppercase letters, [a-z] matches lowercase letters
  const upper = str.match(/[A-Z]/g) || [];
  const lower = str.match(/[a-z]/g) || [];

  return {
    uppercaseCount: upper.length,
    lowercaseCount: lower.length
  };
}

// Example usage:
const text = "Hello World! 123";
console.log(countUpperAndLower(text));
// Output: { uppercaseCount: 2, lowercaseCount: 8 }

```

---

