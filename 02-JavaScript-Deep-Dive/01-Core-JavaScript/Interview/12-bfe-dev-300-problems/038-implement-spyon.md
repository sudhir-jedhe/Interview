# Implement spyOn()

### 38. Implement `spyOn()`

```javascript
function spyOn(obj, methodName) {
  const originalMethod = obj[methodName];
  if (typeof originalMethod !== 'function') {
    throw new Error('Method must be a function');
  }

  const calls = [];

  obj[methodName] = function (...args) {
    calls.push(args);
    return originalMethod.apply(this, args);
  };

  return { calls };
}

```

---

