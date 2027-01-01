# Approach 3: useMemo

### **Approach 3: useMemo**

Use `useMemo` to cache an expensive calculation or preserve a value's reference when appropriate.

```javascript
const filteredProducts = useMemo(() => {
  return products.filter(product =>
    product.name.includes(search)
  );
}, [products, search]);
```

