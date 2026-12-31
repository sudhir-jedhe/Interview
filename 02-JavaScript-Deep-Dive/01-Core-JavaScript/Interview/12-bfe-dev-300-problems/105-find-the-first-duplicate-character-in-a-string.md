# Find the First Duplicate Character in a String

### 105. Find the First Duplicate Character in a String

Finds the character with the smallest rightmost duplicate index or the first character to repeat as we scan.

```javascript
function firstDuplicate(str) {
  const seen = new Set();

  for (const char of str) {
    if (seen.has(char)) {
      return char;
    }
    seen.add(char);
  }

  return null;
}

```

---

