# Implement Object Assign (Object.assign())

### 26. Implement Object Assign (`Object.assign()`)

```javascript
function objectAssign(target, ...sources) {
  if (target === null || target === undefined) {
    throw new TypeError('Cannot convert undefined or null to object');
  }

  const to = Object(target);

  for (const nextSource of sources) {
    if (nextSource !== null && nextSource !== undefined) {
      // Reflect.ownKeys includes both enumerable string keys and Symbols
      for (const nextKey of Reflect.ownKeys(nextSource)) {
        const desc = Object.getOwnPropertyDescriptor(nextSource, nextKey);
        if (desc !== undefined && desc.enumerable) {
          to[nextKey] = nextSource[nextKey];
        }
      }
    }
  }

  return to;
}

```

---

