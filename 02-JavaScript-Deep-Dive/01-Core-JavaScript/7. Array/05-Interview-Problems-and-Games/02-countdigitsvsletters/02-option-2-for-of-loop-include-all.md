# Option 2: for...of Loop (Include All Non-Digit Characters)

### Option 2: `for...of` Loop (Include All Non-Digit Characters)

If you want **"characters"** to include *everything* that isn't a digit (including spaces, symbols, and punctuation):

```javascript
function countDigitsVsAllChars(str) {
  let digitCount = 0;
  let nonDigitCount = 0;

  for (const char of str) {
    if (/\d/.test(char)) {
      digitCount++;
    } else {
      nonDigitCount++;
    }
  }

  return {
    digitCount,
    nonDigitCount,
    totalLength: str.length
  };
}

// Example usage:
const text = "Code 007!";
const result = countDigitsVsAllChars(text);

console.log(result);
// Output: { digitCount: 3, nonDigitCount: 6, totalLength: 9 }

```

---

