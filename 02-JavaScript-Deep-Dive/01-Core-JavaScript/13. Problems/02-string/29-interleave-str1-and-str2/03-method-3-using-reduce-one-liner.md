# Method 3: Using reduce (One-liner)

### Method 3: Using `reduce` (One-liner)

```javascript
let firstInput = 'xyz';
let secondInput = 123;

const interleavedString = [...firstInput].reduce(
  (accumulatedString, currentChar, charIndex) =>
    accumulatedString + currentChar + (String(secondInput)[charIndex] || ''),
  ''
);

console.log(interleavedString); // "x1y2z3"

```

---

### Why `String(secondInput)` is necessary

Because `secondInput` is a number (`123`), it doesn't have an index lookup (e.g., `secondInput[0]` evaluates to `undefined`). Converting it to a string via `String(secondInput)` or `secondInput.toString()` allows iterating over each digit character-by-character.
