# Approach 1: Closure-based memoization

## **Approach 1: Closure-based memoization**

Your first example uses a closure to preserve the cache between function calls.

```javascript
const memoizedAddition = () => {
  const cache = {};

  return (value) => {
    if (value in cache) {
      console.log("Fetching from cache");
      return cache[value];
    }

    console.log("Calculating result");

    const result = value + 20;

    cache[value] = result;

    return result;
  };
};

const addition = memoizedAddition();

console.log(addition(20)); // 40
console.log(addition(20)); // 40
console.log(addition(30)); // 50
```

### **How does closure help?**

The returned function retains access to the `cache` variable even after `memoizedAddition()` has finished executing.

```plaintext
memoizedAddition()
       |
       | Creates cache
       |
       ↓
Returns inner function
       |
       ↓
Inner function retains cache
       |
       ↓
Cache survives between calls
```

### **Important correction**

Your original implementation uses:

```javascript
if (value in cache)
```

For a general-purpose cache, this can produce unexpected results because the `in` operator also checks inherited properties.

For example, keys such as `"constructor"` or `"toString"` can match inherited properties.

Use `Object.hasOwn()` if you choose an object cache:

```javascript
if (Object.hasOwn(cache, value)) {
  return cache[value];
}
```

Also, this approach converts property keys to strings. Therefore, numeric `5` and string `"5"` refer to the same object property.

**Best use case:** Simple caching when inputs are predictable primitive values.

