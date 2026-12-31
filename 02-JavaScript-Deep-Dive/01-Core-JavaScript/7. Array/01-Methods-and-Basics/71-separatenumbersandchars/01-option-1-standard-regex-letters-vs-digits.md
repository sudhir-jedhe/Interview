# Option 1: Standard Regex (Letters vs. Digits)

### Option 1: Standard Regex (Letters vs. Digits)

This is the cleanest approach. It separates numbers (`0-9`) into one array and letters (`a-z`, `A-Z`) into another, ignoring spaces and punctuation.

```javascript
function separateNumbersAndChars(str) {
  // \d matches digits, [a-zA-Z] matches letters
  const numbers = str.match(/\d/g) || [];
  const characters = str.match(/[a-zA-Z]/g) || [];

  return { numbers, characters };
}

// Example usage:
const text = "Hello 123 World! 456";
const result = separateNumbersAndChars(text);

console.log(result.numbers);    // Output: ["1", "2", "3", "4", "5", "6"]
console.log(result.characters); // Output: ["H", "e", "l", "l", "o", "W", "o", "r", "l", "d"]

```

---

