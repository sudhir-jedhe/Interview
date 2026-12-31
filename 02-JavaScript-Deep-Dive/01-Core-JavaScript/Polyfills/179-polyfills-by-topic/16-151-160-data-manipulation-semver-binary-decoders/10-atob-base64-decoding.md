# atob() Base64 Decoding

**160. `atob()` Base64 Decoding**

```javascript
function myAtob(encoded) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
  let str = encoded.replace(/=+$/, ""),
    res = "";
  for (let i = 0; i < str.length; i += 4) {
    const enc1 = chars.indexOf(str[i]),
      enc2 = chars.indexOf(str[i + 1]);
    const enc3 = chars.indexOf(str[i + 2]),
      enc4 = chars.indexOf(str[i + 3]);
    const b1 = (enc1 << 2) | (enc2 >> 4);
    const b2 = ((enc2 & 15) << 4) | (enc3 !== -1 ? enc3 >> 2 : 0);
    const b3 = ((enc3 & 3) << 6) | (enc4 !== -1 ? enc4 : 0);
    res += String.fromCharCode(b1);
    if (enc3 !== -1) res += String.fromCharCode(b2);
    if (enc4 !== -1) res += String.fromCharCode(b3);
  }
  return res;
}
```

---

