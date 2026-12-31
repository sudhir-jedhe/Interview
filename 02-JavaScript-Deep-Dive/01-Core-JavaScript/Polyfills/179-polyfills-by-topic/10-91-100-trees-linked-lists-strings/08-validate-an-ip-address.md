# Validate an IP Address

**98. Validate an IP Address**

```javascript
function isValidIP(ip) {
  const isV4 =
    ip.split(".").length === 4 &&
    ip.split(".").every((seg) => {
      if (!/^\d+$/.test(seg)) return false;
      if (seg.length > 1 && seg[0] === "0") return false;
      return +seg >= 0 && +seg <= 255;
    });
  const isV6 =
    ip.split(":").length === 8 &&
    ip.split(":").every((seg) => /^[0-9a-fA-F]{1,4}$/.test(seg));
  return isV4 || isV6;
}
```

