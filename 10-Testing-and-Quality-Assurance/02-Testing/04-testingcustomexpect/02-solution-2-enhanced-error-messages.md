# Solution 2: Enhanced Error Messages

### **Solution 2: Enhanced Error Messages**

```javascript
function customExpect(actual) {
  return {
    toBe(expected) {
      if (actual === expected) {
        // No error, do not return anything
      } else {
        throw new Error(`Expected ${actual} to be ${expected}`);
      }
    },
    not: {
      toBe(expected) {
        if (actual !== expected) {
          // No error, do not return anything
        } else {
          throw new Error(`Expected ${actual} not to be ${expected}`);
        }
      },
    },
  };
}
```

In this solution, you've added error messages that indicate what was expected versus what was actual. This is helpful for debugging.

