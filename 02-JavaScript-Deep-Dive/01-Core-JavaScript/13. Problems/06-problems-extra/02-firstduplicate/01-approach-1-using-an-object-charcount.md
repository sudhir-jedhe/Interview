# Approach 1: Using an Object (charCount)

### Approach 1: Using an Object (`charCount`)

```javascript
function firstDuplicateCharacter(str) {
  const charCount = {};

  for (let char of str) {
    if (charCount[char]) {
      return char;
    } else {
      charCount[char] = true;
    }
  }

  return null; // No duplicate character found
}
```

### Explanation

- **Time Complexity**: O(n), where `n` is the length of the string.
- **Space Complexity**: O(n) due to the usage of an object (`charCount`) to track the characters.
- The function loops through each character of the string and stores it in the object `charCount`. If a character already exists in the object, it returns that character as the first duplicate.

