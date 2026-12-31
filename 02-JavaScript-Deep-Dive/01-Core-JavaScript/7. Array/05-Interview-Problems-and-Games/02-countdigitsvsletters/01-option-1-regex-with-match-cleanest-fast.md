# Option 1: Regex with match() (Cleanest & Fast)

### Option 1: Regex with `match()` (Cleanest & Fast)

This method counts **digits** vs **letters**, ignoring spaces and punctuation.

```javascript
function countDigitsVsLetters(str) {
  // \d matches digits (0-9)
  // [a-zA-Z] matches letters (case-insensitive)
  const digits = str.match(/\d/g) || [];
  const letters = str.match(/[a-zA-Z]/g) || [];

  return {
    digitCount: digits.length,
    letterCount: letters.length,
    totalLength: str.length
  };
}

// Example usage:
const text = "User 123 has 45 items!";
const result = countDigitsVsLetters(text);

console.log(result);
// Output: { digitCount: 5, letterCount: 12, totalLength: 22 }

```

---

