# Solution 1: Standard Two-Pass Hash Map / Frequency Array

### Solution 1: Standard Two-Pass Hash Map / Frequency Array

For lowercase English letters (`'a'` to `'z'`), a fixed-size integer array of length 26 acts as a fast direct-address hash map.

```javascript
/**
 * Returns the index of the first non-repeating character.
 * @param {string} inputString
 * @return {number} Returns index if found, else -1
 */
function findFirstUniqueCharacterIndex(inputString) {
  const characterCounts = new Array(26).fill(0);
  const lowercaseABaseCode = "a".charCodeAt(0);

  // Pass 1: Build frequency map
  for (let charIndex = 0; charIndex < inputString.length; charIndex++) {
    characterCounts[inputString.charCodeAt(charIndex) - lowercaseABaseCode]++;
  }

  // Pass 2: Find the first character with a count of 1
  for (let charIndex = 0; charIndex < inputString.length; charIndex++) {
    if (characterCounts[inputString.charCodeAt(charIndex) - lowercaseABaseCode] === 1) {
      return charIndex; // Return index (or inputString[charIndex] for the character itself)
    }
  }

  return -1;
}

// Example usage:
console.log(findFirstUniqueCharacterIndex("leetcode")); // Output: 0 ('l')
console.log(findFirstUniqueCharacterIndex("loveleetcode")); // Output: 2 ('v')
console.log(findFirstUniqueCharacterIndex("aabb")); // Output: -1
```

---

