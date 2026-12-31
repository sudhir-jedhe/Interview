# Convert Base64 to String (Without atob)

### 299. Convert Base64 to String (Without `atob`)

Decodes a valid Base64 string back into its original text representation.

```javascript
function base64ToString(base64) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  const clean = base64.replace(/=+$/, '');
  let binaryString = '';

  for (const char of clean) {
    const index = chars.indexOf(char);
    if (index === -1) throw new Error('Invalid Base64 character');
    binaryString += index.toString(2).padStart(6, '0');
  }

  let result = '';
  for (let i = 0; i + 8 <= binaryString.length; i += 8) {
    const byte = binaryString.slice(i, i + 8);
    result += String.fromCharCode(parseInt(byte, 2));
  }

  return result;
}

```

---

