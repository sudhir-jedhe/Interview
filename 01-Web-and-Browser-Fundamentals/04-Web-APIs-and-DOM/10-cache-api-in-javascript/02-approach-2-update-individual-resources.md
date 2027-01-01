# Approach 2: Update individual resources

### **Approach 2: Update individual resources**

```javascript
async function updateProductCache() {
  const cache = await caches.open("products-v2");

  const response = await fetch("/api/products");

  if (response.ok) {
    await cache.put("/api/products", response.clone());
  }
}
```

