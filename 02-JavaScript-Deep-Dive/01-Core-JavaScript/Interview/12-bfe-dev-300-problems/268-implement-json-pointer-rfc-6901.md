# Implement JSON Pointer (RFC 6901)

### 268. Implement JSON Pointer (`RFC 6901`)

Evaluates RFC 6901 JSON pointer strings against a nested JavaScript object, handling escaped tokens `~0` (`~`) and `~1` (`/`).

```javascript
function jsonPointer(data, pointer) {
  if (pointer === '') return data;
  if (!pointer.startsWith('/')) {
    throw new Error('Invalid JSON Pointer: must start with "/"');
  }

  const tokens = pointer
    .slice(1)
    .split('/')
    .map((token) => token.replace(/~1/g, '/').replace(/~0/g, '~'));

  let curr = data;

  for (const token of tokens) {
    if (curr === null || curr === undefined) {
      return undefined;
    }

    if (Array.isArray(curr)) {
      if (token === '-' || !/^\d+$/.test(token)) {
        return undefined;
      }
      curr = curr[Number(token)];
    } else if (typeof curr === 'object') {
      curr = curr[token];
    } else {
      return undefined;
    }
  }

  return curr;
}

```

---

