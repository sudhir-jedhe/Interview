# Approach 1: Throw an error

### **Approach 1: Throw an error**

```javascript
function createCounter() {
  let count = 0;

  return {
    increment() {
      if (count >= Number.MAX_SAFE_INTEGER) {
        throw new RangeError("Counter limit exceeded");
      }

      return ++count;
    },

    getCount() {
      return count;
    }
  };
}
```

