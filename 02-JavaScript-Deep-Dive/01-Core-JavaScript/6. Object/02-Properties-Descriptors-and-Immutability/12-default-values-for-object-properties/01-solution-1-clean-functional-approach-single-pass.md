# Solution 1: Clean Functional Approach (Single Pass)

#### Solution 1: Clean Functional Approach (Single Pass)

```javascript
const defaults = (obj, ...defs) => {
  // Merge defaults from left-to-right into a single baseline
  const mergedDefs = Object.assign({}, ...defs);

  // Re-assign missing or undefined values onto a copy of the target object
  const result = Object.assign({}, obj);

  for (const key of Object.keys({ ...mergedDefs, ...obj })) {
    if (result[key] === undefined) {
      result[key] = mergedDefs[key];
    }
  }

  return result;
};

```

