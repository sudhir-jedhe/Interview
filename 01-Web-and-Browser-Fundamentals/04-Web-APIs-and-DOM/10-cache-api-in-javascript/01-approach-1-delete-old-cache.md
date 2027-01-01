# Approach 1: Delete old cache

### **Approach 1: Delete old cache**

```javascript
async function deleteOldCaches() {
  const currentCache = "products-v2";

  const cacheNames = await caches.keys();

  await Promise.all(
    cacheNames
      .filter((name) => name.startsWith("products-") && name !== currentCache)
      .map((name) => caches.delete(name)),
  );
}
```

