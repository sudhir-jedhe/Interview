# Approach 2 – Using filter()

### **Approach 2 – Using filter()**

```javascript
const arr = [10, 20, 30, 40, 50];

const result = arr.filter((_, index) => index >= 1 && index < 4);

console.log(result);
// [20, 30, 40]
```

Useful for index-based filtering, but `filter()` is not a direct replacement for `slice()` because it invokes a callback and skips sparse holes.

