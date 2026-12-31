# Most Frequently Occurring Character

### 145. Most Frequently Occurring Character

Finds the character with the highest occurrence in a string. Returns an array of characters in case of ties.

```javascript
function countChar(text) {
  if (!text) return [];

  const freq = new Map();
  let maxCount = 0;

  for (const char of text) {
    const count = (freq.get(char) || 0) + 1;
    freq.set(char, count);
    if (count > maxCount) {
      maxCount = count;
    }
  }

  const result = [];
  for (const [char, count] of freq.entries()) {
    if (count === maxCount) {
      result.push(char);
    }
  }

  return result.length === 1 ? result[0] : result;
}

```

---

