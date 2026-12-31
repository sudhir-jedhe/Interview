# Option 2: Single Pass Loop (Include Everything)

### Option 2: Single Pass Loop (Include Everything)

If you want to iterate through every character in the string once and separate digits from non-digits (including spaces and symbols), use a `for...of` loop:

```javascript
function splitStringByCharType(str) {
  const numbers = [];
  const characters = [];

  for (const char of str) {
    if (/\d/.test(char)) {
      numbers.push(char);
    } else {
      characters.push(char); // Includes letters, spaces, and punctuation
    }
  }

  return { numbers, characters };
}

// Example usage:
const text = "A1b2C3!";
const result = splitStringByCharType(text);

console.log(result.numbers);    // Output: ["1", "2", "3"]
console.log(result.characters); // Output: ["A", "b", "C", "!"]

```

---

