# Uncompress String

### 173. Uncompress String

Uncompresses strings encoded in the format `k(string)` where enclosed text is repeated `k` times.

```javascript
function uncompress(str) {
  const stack = [];
  let currentNum = 0;
  let currentStr = '';

  for (const char of str) {
    if (/\d/.test(char)) {
      currentNum = currentNum * 10 + Number(char);
    } else if (char === '(') {
      stack.push(currentStr);
      stack.push(currentNum);
      currentStr = '';
      currentNum = 0;
    } else if (char === ')') {
      const count = stack.pop();
      const prevStr = stack.pop();
      currentStr = prevStr + currentStr.repeat(count);
    } else {
      currentStr += char;
    }
  }

  return currentStr;
}

```

---

