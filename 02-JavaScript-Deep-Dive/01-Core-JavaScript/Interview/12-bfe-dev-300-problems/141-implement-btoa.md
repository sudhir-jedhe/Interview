# Implement btoa()

### 141. Implement `btoa()`

Encodes a binary string into Base64 format using the standard 64-character ASCII alphabet.

```javascript
function myBtoa(str) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  let result = '';

  for (let i = 0; i < str.length; i += 3) {
    const byte1 = str.charCodeAt(i);
    const byte2 = i + 1 < str.length ? str.charCodeAt(i + 1) : NaN;
    const byte3 = i + 2 < str.length ? str.charCodeAt(i + 2) : NaN;

    if (byte1 > 255 || byte2 > 255 || byte3 > 255) {
      throw new Error('The string to be encoded contains characters outside of the Latin1 range.');
    }

    const b1 = byte1 >> 2;
    const b2 = ((byte1 & 3) << 4) | (isNaN(byte2) ? 0 : byte2 >> 4);
    const b3 = isNaN(byte2) ? 64 : ((byte2 & 15) << 2) | (isNaN(byte3) ? 0 : byte3 >> 6);
    const b4 = isNaN(byte3) ? 64 : byte3 & 63;

    result += chars[b1] + chars[b2] + (b3 === 64 ? '=' : chars[b3]) + (b4 === 64 ? '=' : chars[b4]);
  }

  return result;
}

```

---

