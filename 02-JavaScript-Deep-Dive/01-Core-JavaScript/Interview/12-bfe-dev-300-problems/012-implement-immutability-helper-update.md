# Implement Immutability Helper (update)

### 12. Implement Immutability Helper (`update`)

Implements commands like `$push`, `$set`, `$merge`, and `$apply` while preserving references to unchanged parts of the tree.

```javascript
function update(data, command) {
  if ('$push' in command) {
    if (!Array.isArray(data)) throw new Error('Target must be an array for $push');
    return [...data, ...command.$push];
  }

  if ('$set' in command) {
    return command.$set;
  }

  if ('$merge' in command) {
    if (typeof data !== 'object' || data === null) throw new Error('Target must be an object for $merge');
    return { ...data, ...command.$merge };
  }

  if ('$apply' in command) {
    return command.$apply(data);
  }

  // Nested path updates
  const result = Array.isArray(data) ? [...data] : { ...data };
  for (const key of Object.keys(command)) {
    result[key] = update(data[key], command[key]);
  }
  return result;
}

```

---

