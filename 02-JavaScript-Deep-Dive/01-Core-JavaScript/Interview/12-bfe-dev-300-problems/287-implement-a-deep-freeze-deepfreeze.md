# Implement a Deep Freeze (deepFreeze)

### 287. Implement a Deep Freeze (`deepFreeze`)

Recursively calls `Object.freeze()` on an object and all nested properties to guarantee complete immutability.

```javascript
function deepFreeze(obj) {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  // Freeze properties first
  for (const key of Reflect.ownKeys(obj)) {
    const val = obj[key];
    if (val !== null && typeof val === 'object' && !Object.isFrozen(val)) {
      deepFreeze(val);
    }
  }

  return Object.freeze(obj);
}

```

---

