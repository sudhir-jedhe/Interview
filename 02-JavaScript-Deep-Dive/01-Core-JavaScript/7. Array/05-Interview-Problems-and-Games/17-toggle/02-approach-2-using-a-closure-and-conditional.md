# Approach 2: Using a closure and conditional reset

### **Approach 2: Using a closure and conditional reset**

You can avoid the modulo operator:

```javascript
function toggle(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
        throw new Error("Array cannot be empty.");
    }

    let index = 0;

    return function () {
        const result = arr[index];

        index++;

        if (index === arr.length) {
            index = 0;
        }

        return result;
    };
}
```

This produces the same cyclic behavior.

