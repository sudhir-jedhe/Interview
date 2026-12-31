# Validate Number String

### 166. Validate Number String

Checks whether a string is a valid numeric literal (including signs, scientific notation, and decimals).

```javascript
function validateNumber(str) {
  const s = str.trim();
  if (!s) return false;

  let seenDigit = false;
  let seenDot = false;
  let seenE = false;

  for (let i = 0; i < s.length; i++) {
    const char = s[i];

    if (/\d/.test(char)) {
      seenDigit = true;
    } else if (char === '.') {
      if (seenDot || seenE) return false;
      seenDot = true;
    } else if (char === 'e' || char === 'E') {
      if (seenE || !seenDigit) return false;
      seenE = true;
      seenDigit = false; // Must have a digit after exponent
    } else if (char === '+' || char === '-') {
      if (i !== 0 && s[i - 1] !== 'e' && s[i - 1] !== 'E') {
        return false;
      }
    } else {
      return false;
    }
  }

  return seenDigit;
}

```

---

