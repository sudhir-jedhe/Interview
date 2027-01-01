# Approach 2: Cache processed results

### **Approach 2: Cache processed results**

```javascript
const imageCache = new Map();

async function processWithCache(file, settings) {
  const key = createCacheKey(file, settings);

  if (imageCache.has(key)) {
    return imageCache.get(key);
  }

  const result = await processImage(file, settings);

  imageCache.set(key, result);

  return result;
}
```

