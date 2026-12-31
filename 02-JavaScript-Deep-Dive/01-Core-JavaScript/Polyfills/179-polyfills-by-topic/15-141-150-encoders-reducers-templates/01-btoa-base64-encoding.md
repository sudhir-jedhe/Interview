# btoa() Base64 Encoding

**141. `btoa()` Base64 Encoding**

```javascript
function myBtoa(str) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
  let res = "";
  for (let i = 0; i < str.length; i += 3) {
    const b1 = str.charCodeAt(i),
      b2 = str.charCodeAt(i + 1),
      b3 = str.charCodeAt(i + 2);
    const enc1 = b1 >> 2;
    const enc2 = ((b1 & 3) << 4) | (isNaN(b2) ? 0 : b2 >> 4);
    const enc3 = isNaN(b2) ? 64 : ((b2 & 15) << 2) | (isNaN(b3) ? 0 : b3 >> 6);
    const enc4 = isNaN(b3) ? 64 : b3 & 63;
    res += chars[enc1] + chars[enc2] + chars[enc3] + chars[enc4];
  }
  return res;
}
```

