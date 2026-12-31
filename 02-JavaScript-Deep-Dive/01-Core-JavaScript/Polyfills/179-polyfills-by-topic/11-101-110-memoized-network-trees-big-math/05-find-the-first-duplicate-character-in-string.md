# Find the First Duplicate Character in String

**105. Find the First Duplicate Character in String**

```javascript
function firstDuplicate(str) {
  const seen = new Set();
  for (const c of str) {
    if (seen.has(c)) return c;
    seen.add(c);
  }
  return null;
}
```

