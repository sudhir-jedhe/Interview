# Solution 1: Use rounding

### **Solution 1: Use rounding**

```js
const result = 0.1 + 0.2;

console.log(Number(result.toFixed(2)));
// 0.3
```

`toFixed()` returns a string, so convert it back if a Number is needed.

