# Convert String to Base64 (Without btoa)

### 298. Convert String to Base64 (Without `btoa`)

Converts a UTF-8/ASCII string directly into a Base64-encoded string using bitwise operators.

```javascript
function stringToBase64(str) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  let binaryString = '';

  for (let i = 0; i < str.length; i++) {
    binaryString += str.charCodeAt(i).toString(2).padStart(8, '0');
  }

  let result = '';
  let i = 0;

  while (i < binaryString.length) {
    const chunk = binaryString.slice(i, i + 6);
    if (chunk.length === 6) {
      result += chars[parseInt(chunk, 2)];
    } else {
      // Pad missing bits with 0s
      const paddedChunk = chunk.padEnd(6, '0');
      result += chars[parseInt(paddedChunk, 2)];
    }
    i += 6;
  }

  // Add padding '=' characters to make length multiple of 4
  const paddingNeeded = (4 - (result.length % 4)) % 4;
  return result + '='.repeat(paddingNeeded);
}

```

---

