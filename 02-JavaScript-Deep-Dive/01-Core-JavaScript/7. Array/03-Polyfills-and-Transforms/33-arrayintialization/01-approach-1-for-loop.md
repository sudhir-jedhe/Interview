# Approach 1: For loop

### **Approach 1: For loop**

```javascript
function createArray(n) {
    const result = [];

    for (let i = 0; i < n; i++) {
        result.push(i);
    }

    return result;
}

console.log(createArray(5));
// [0, 1, 2, 3, 4]
```

