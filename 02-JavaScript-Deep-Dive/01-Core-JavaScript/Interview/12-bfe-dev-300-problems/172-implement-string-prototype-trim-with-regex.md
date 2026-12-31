# Implement String.prototype.trim() with Regex

### 172. Implement `String.prototype.trim()` with Regex

Trims all leading and trailing whitespace characters without mutating the original string.

```javascript
function trim(str) {
  return str.replace(/^\s+|\s+$/g, '');
}

```

---

