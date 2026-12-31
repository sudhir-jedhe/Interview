# Remove Characters ("b" and "ac")

**165. Remove Characters (`"b"` and `"ac"`)**

```javascript
function removeChars(str) {
  let s = "";
  for (const c of str) {
    if (c === "b") continue;
    if (c === "c" && s[s.length - 1] === "a") s = s.slice(0, -1);
    else s += c;
  }
  return s;
}
```

