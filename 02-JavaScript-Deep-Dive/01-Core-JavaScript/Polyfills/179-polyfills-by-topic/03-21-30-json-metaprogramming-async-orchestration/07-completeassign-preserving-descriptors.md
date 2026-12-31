# completeAssign() (Preserving Descriptors)

**27. `completeAssign()` (Preserving Descriptors)**

```javascript
function completeAssign(target, ...sources) {
  if (target === null || target === undefined) throw new TypeError();
  const to = Object(target);
  sources.forEach((s) => {
    if (s !== null && s !== undefined)
      Object.defineProperties(to, Object.getOwnPropertyDescriptors(s));
  });
  return to;
}
```

