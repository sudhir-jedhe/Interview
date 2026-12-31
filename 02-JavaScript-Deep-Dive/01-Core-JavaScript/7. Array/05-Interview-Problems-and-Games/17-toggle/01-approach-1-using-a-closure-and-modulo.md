# Approach 1: Using a closure and modulo (recommended)

### **Approach 1: Using a closure and modulo (recommended)**

This is your original approach.

```javascript
function toggle(arr) {
    let index = 0;

    return () => {
        const result = arr[index];
        index = (index + 1) % arr.length;
        return result;
    };
}
```

**Complexity:** O(1) time per call and O(1) auxiliary space, excluding the input array.

Use input validation in production code.

