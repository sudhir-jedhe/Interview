# Method 2: Using Object.fromEntries() and Object.entries() (Concise ES2019+)

### Method 2: Using `Object.fromEntries()` and `Object.entries()` (Concise ES2019+)

If you prefer a concise single-liner, convert the object into an array of `[key, value]` entries, filter out the unwanted keys, and convert it back into an object.

```javascript
const omit = (obj, keysToOmit) => {
  const omitSet = new Set(keysToOmit);
  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => !omitSet.has(key))
  );
};

// Example usage:
const product = { id: 1, name: "Laptop", price: 999, internalCode: "X9" };
const cleanedProduct = omit(product, ["internalCode"]);

console.log(cleanedProduct); 
// Output: { id: 1, name: "Laptop", price: 999 }

```

---

