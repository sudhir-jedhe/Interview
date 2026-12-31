# Object Assign

**26. `Object.assign()**`

```javascript
function objectAssign(target, ...sources) {
  if (target === null || target === undefined) throw new TypeError();
  const to = Object(target);
  for (const s of sources) {
    if (s !== null && s !== undefined) {
      Reflect.ownKeys(s).forEach((k) => {
        if (Object.prototype.propertyIsEnumerable.call(s, k)) to[k] = s[k];
      });
    }
  }
  return to;
}
```

