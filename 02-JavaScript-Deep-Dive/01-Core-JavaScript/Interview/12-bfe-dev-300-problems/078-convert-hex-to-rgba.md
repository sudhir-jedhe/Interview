# Convert Hex to RGBA

### 78. Convert Hex to RGBA

```javascript
function hexToRgba(hex) {
  let cleanHex = hex.startsWith('#') ? hex.slice(1) : hex;

  // Expand short hex: #RGB / #RGBA -> #RRGGBB / #RRGGBBAA
  if (cleanHex.length === 3 || cleanHex.length === 4) {
    cleanHex = cleanHex
      .split('')
      .map((char) => char + char)
      .join('');
  }

  if (cleanHex.length !== 6 && cleanHex.length !== 8) {
    throw new Error('Invalid HEX color');
  }

  const r = parseInt(cleanHex.slice(0, 2), 16);
  const g = parseInt(cleanHex.slice(2, 4), 16);
  const b = parseInt(cleanHex.slice(4, 6), 16);

  let a = 1;
  if (cleanHex.length === 8) {
    a = Math.round((parseInt(cleanHex.slice(6, 8), 16) / 255) * 100) / 100;
  }

  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

```

---

