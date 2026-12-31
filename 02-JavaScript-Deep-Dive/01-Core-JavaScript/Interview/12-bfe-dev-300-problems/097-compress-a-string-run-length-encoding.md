# Compress a String (Run-Length Encoding)

### 97. Compress a String (Run-Length Encoding)

Compresses repeated consecutive characters into `[character][count]`. If count is 1, the count is omitted.

```javascript
function compress(str) {
  if (!str) return '';

  let compressed = '';
  let count = 1;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) {
      count++;
    } else {
      compressed += str[i] + (count > 1 ? count : '');
      count = 1;
    }
  }

  return compressed;
}

```

---

