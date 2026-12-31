# Find the First Non-Repeating Character in a String

### 11. Find the First Non-Repeating Character in a String

Single-pass frequency mapping followed by an index check in $O(n)$ time.

```javascript
function firstNonRepeatingChar(str) {
  const charCount = new Map();

  for (const char of str) {
    charCount.set(char, (charCount.get(char) || 0) + 1);
  }

  for (const char of str) {
    if (charCount.get(char) === 1) {
      return char;
    }
  }

  return null;
}

```

---

