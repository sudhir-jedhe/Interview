# Implement JSON.stringify()

### 22. Implement `JSON.stringify()`

```javascript
function jsonStringify(data) {
  // Handle circular references detection if needed, standard primitives first:
  if (typeof data === 'bigint') {
    throw new TypeError('Do not know how to serialize a BigInt');
  }
  if (typeof data === 'symbol' || typeof data === 'function' || data === undefined) {
    return undefined;
  }
  if (data === null || typeof data === 'boolean') {
    return `${data}`;
  }
  if (typeof data === 'number') {
    return isFinite(data) ? `${data}` : 'null';
  }
  if (typeof data === 'string') {
    return `"${data}"`;
  }
  if (data instanceof Date) {
    return `"${data.toISOString()}"`;
  }
  if (Array.isArray(data)) {
    const items = data.map(item => {
      const serialized = jsonStringify(item);
      return serialized === undefined ? 'null' : serialized;
    });
    return `[${items.join(',')}]`;
  }
  if (typeof data === 'object') {
    // Support toJSON method if available
    if (typeof data.toJSON === 'function') {
      return jsonStringify(data.toJSON());
    }
    const pairs = Object.entries(data)
      .filter(([key, value]) => 
        typeof key !== 'symbol' &&
        value !== undefined &&
        typeof value !== 'symbol' &&
        typeof value !== 'function'
      )
      .map(([key, value]) => `"${key}":${jsonStringify(value)}`);

    return `{${pairs.join(',')}}`;
  }
}

```

---

