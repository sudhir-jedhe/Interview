# Approach 2: Using new Array()

### **Approach 2: Using new Array()**

```javascript
const arr = new Array(5);

console.log(arr.length); // 5

console.log(0 in arr); // false
```

This creates five empty slots, not five explicit `undefined` values.

