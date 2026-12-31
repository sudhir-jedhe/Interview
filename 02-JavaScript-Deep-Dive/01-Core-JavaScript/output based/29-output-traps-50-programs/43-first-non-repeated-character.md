# First Non-Repeated Character (4.30.44 AM.png)

### 2. First Non-Repeated Character (`4.30.44 AM.png`)

```javascript
function firstNonRepeatedChar(str) {
  const count = {};
  for (const char of str) count[char] = (count[char] || 0) + 1;
  for (const char of str) {
    if (count[char] === 1) return char;
  }
  return null;
}

console.log(firstNonRepeatedChar("aabbcddffe")); // "c"

```

---

