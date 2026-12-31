# Parse URL Query String to Nested Object

### 270. Parse URL Query String to Nested Object

Deserializes bracket-notated query strings into nested objects and arrays.

```javascript
function queryStringToObject(queryString) {
  const result = {};
  if (!queryString) return result;

  const cleanQuery = queryString.startsWith('?') ? queryString.slice(1) : queryString;
  const pairs = cleanQuery.split('&').filter(Boolean);

  for (const pair of pairs) {
    const [rawKey, rawVal = ''] = pair.split('=');
    const key = decodeURIComponent(rawKey);
    const val = decodeURIComponent(rawVal);

    // Extract path keys: 'a[b][0]' -> ['a', 'b', '0']
    const keys = key.replace(/\]/g, '').split('[');
    let curr = result;

    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const isLast = i === keys.length - 1;

      if (isLast) {
        curr[k] = val;
      } else {
        const nextKey = keys[i + 1];
        const nextIsArray = /^\d+$/.test(nextKey);

        if (!curr[k]) {
          curr[k] = nextIsArray ? [] : {};
        }
        curr = curr[k];
      }
    }
  }

  return result;
}

```

