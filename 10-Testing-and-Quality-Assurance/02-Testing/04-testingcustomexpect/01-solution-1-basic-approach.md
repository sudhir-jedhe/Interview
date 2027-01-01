# Solution 1: Basic Approach

### **Solution 1: Basic Approach**

```javascript
function customExpect(actual) {
  return {
    toBe(expected) {
      if (expected !== actual) throw new Error();
    },
    not: {
      toBe(expected) {
        if (expected === actual) throw new Error();
      },
    },
  };
}
```

This solution works, but it throws an error without a message, which isn't very helpful for debugging. Additionally, the structure works fine but doesn't include the expected error message when things go wrong.

