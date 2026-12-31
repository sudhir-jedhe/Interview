# Implement Run-Length Decoding

### 300. Implement Run-Length Decoding

Decodes a compressed string of repeated character groups (`"a3b2c1"` $\rightarrow$ `"aaabbc"`).

```javascript
function decodeRLE(str) {
  let result = '';
  let i = 0;

  while (i < str.length) {
    const char = str[i++];
    let countStr = '';

    while (i < str.length && /\d/.test(str[i])) {
      countStr += str[i++];
    }

    const count = countStr ? parseInt(countStr, 10) : 1;
    result += char.repeat(count);
  }

  return result;
}

```
