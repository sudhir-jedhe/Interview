# Solution 1: Standard Two-Pass Hash Map / Frequency Array

### Solution 1: Standard Two-Pass Hash Map / Frequency Array

For lowercase English letters (`'a'` to `'z'`), a fixed-size integer array of length 26 acts as a fast direct-address hash map.

```javascript
/**
 * Returns the index of the first non-repeating character.
 * @param {string} s
 * @return {number} Returns index if found, else -1
 */
function firstUniqChar(s) {
  const charCounts = new Array(26).fill(0);
  const codeA = "a".charCodeAt(0);

  // Pass 1: Build frequency map
  for (let i = 0; i < s.length; i++) {
    charCounts[s.charCodeAt(i) - codeA]++;
  }

  // Pass 2: Find the first character with a count of 1
  for (let i = 0; i < s.length; i++) {
    if (charCounts[s.charCodeAt(i) - codeA] === 1) {
      return i; // Return index (or s[i] for the character itself)
    }
  }

  return -1;
}

// Example usage:
console.log(firstUniqChar("leetcode")); // Output: 0 ('l')
console.log(firstUniqChar("loveleetcode")); // Output: 2 ('v')
console.log(firstUniqChar("aabb")); // Output: -1
```

---

