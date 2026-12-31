# Convert Nested Object to URL Query String

### 269. Convert Nested Object to URL Query String

Serializes deeply nested objects and arrays into structured URL encoded query strings (`key[nested]=value`).

```javascript
function objectToQueryString(obj, prefix = '') {
  const pairs = [];

  for (const [key, value] of Object.entries(obj)) {
    if (value === undefined || value === null) continue;

    const fullKey = prefix ? `${prefix}[${key}]` : key;

    if (typeof value === 'object') {
      const nested = objectToQueryString(value, fullKey);
      if (nested) pairs.push(nested);
    } else {
      pairs.push(`${encodeURIComponent(fullKey)}=${encodeURIComponent(value)}`);
    }
  }

  return pairs.join('&');
}

```

---

