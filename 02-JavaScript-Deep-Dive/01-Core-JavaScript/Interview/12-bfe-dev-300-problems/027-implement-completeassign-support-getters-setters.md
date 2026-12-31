# Implement completeAssign() (Support Getters & Setters)

### 27. Implement `completeAssign()` (Support Getters & Setters)

```javascript
function completeAssign(target, ...sources) {
  if (target === null || target === undefined) {
    throw new TypeError('Cannot convert undefined or null to object');
  }

  const to = Object(target);

  for (const source of sources) {
    if (source !== null && source !== undefined) {
      const descriptors = Object.getOwnPropertyDescriptors(source);
      // Copy full descriptors to preserve getters and setters
      Object.defineProperties(to, descriptors);
    }
  }

  return to;
}

```

---

