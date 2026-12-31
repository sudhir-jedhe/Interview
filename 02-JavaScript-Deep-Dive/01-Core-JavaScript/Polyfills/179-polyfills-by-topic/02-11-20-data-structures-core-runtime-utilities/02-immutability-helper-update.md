# Immutability Helper (update)

**12. Immutability Helper (`update`)**

```javascript
function update(data, spec) {
  if ("$push" in spec) return [...data, ...spec.$push];
  if ("$set" in spec) return spec.$set;
  if ("$merge" in spec) return { ...data, ...spec.$merge };
  if ("$apply" in spec) return spec.$apply(data);
  const result = Array.isArray(data) ? [...data] : { ...data };
  for (const key of Object.keys(spec))
    result[key] = update(data[key], spec[key]);
  return result;
}
```

