# Deep Merge Objects (deepMerge)

### 297. Deep Merge Objects (`deepMerge`)

Recursively merges nested objects while combining arrays or overwriting primitive leaves.

```javascript
function deepMerge(target, ...sources) {
  if (target === null || typeof target !== 'object') return target;

  for (const source of sources) {
    if (source === null || typeof source !== 'object') continue;

    for (const key of Reflect.ownKeys(source)) {
      const srcVal = source[key];
      const tgtVal = target[key];

      if (Array.isArray(tgtVal) && Array.isArray(srcVal)) {
        target[key] = [...tgtVal, ...srcVal];
      } else if (
        tgtVal && typeof tgtVal === 'object' && !Array.isArray(tgtVal) &&
        srcVal && typeof srcVal === 'object' && !Array.isArray(srcVal)
      ) {
        target[key] = deepMerge({ ...tgtVal }, srcVal);
      } else {
        target[key] = srcVal;
      }
    }
  }

  return target;
}

```

---

