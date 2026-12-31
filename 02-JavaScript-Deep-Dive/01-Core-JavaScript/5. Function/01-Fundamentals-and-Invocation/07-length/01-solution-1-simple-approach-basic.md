# Solution 1: Simple Approach (Basic)

### **Solution 1: Simple Approach (Basic)**

The first solution directly uses the `.length` property of the function object. This works because the `.length` property returns the number of parameters the function is expected to receive (based on its signature).

```javascript
// Implement a function that returns the number of parameters expected by a function

function getParameterCount(func) {
  return func.length; // Directly return the number of parameters of the function
}

function add(a, b) {
  return a + b;
}

console.log(getParameterCount(add)); // 2
```

This approach works well if all you need is a direct count of the parameters, and you don't need to handle additional validation or edge cases.

