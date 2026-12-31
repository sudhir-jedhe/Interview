# Validate an IP Address (IPv4 & IPv6)

### 98. Validate an IP Address (IPv4 & IPv6)

```javascript
function validIP(str) {
  // IPv4 Check
  const ipv4Parts = str.split('.');
  if (ipv4Parts.length === 4) {
    const isValidIPv4 = ipv4Parts.every((part) => {
      if (!/^\d+$/.test(part)) return false;
      if (part.length > 1 && part.startsWith('0')) return false; // No leading zeros
      const num = Number(part);
      return num >= 0 && num <= 255;
    });
    if (isValidIPv4) return 'IPv4';
  }

  // IPv6 Check
  const ipv6Parts = str.split(':');
  if (ipv6Parts.length === 8) {
    const isValidIPv6 = ipv6Parts.every((part) => {
      return /^[0-9a-fA-F]{1,4}$/.test(part);
    });
    if (isValidIPv6) return 'IPv6';
  }

  return 'Neither';
}

```

---

