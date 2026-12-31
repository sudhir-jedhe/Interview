# Implement String trim()

### 95. Implement String `trim()`

Trims leading and trailing whitespace characters without modifying the original string.

```javascript
function trim(str) {
  // Matches leading (^\s+) and trailing (\s+$) whitespace
  return str.replace(/^\s+|\s+$/g, '');
}

```

---

