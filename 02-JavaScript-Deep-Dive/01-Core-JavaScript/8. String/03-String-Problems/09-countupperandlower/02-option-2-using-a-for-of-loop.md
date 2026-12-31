# Option 2: Using a for...of Loop — Single-Pass Check

### Option 2: Using a `for...of` Loop — Single-Pass Check

If you want to iterate through the string in a single pass without creating intermediate arrays:

```javascript
function countUpperAndLowerLoop(str) {
  let uppercaseCount = 0;
  let lowercaseCount = 0;

  for (const char of str) {
    if (char >= 'A' && char <= 'Z') {
      uppercaseCount++;
    } else if (char >= 'a' && char <= 'z') {
      lowercaseCount++;
    }
  }

  return { uppercaseCount, lowercaseCount };
}

// Example usage:
const text = "JavaScript ES6";
console.log(countUpperAndLowerLoop(text));
// Output: { uppercaseCount: 3, lowercaseCount: 9 }

```

---

