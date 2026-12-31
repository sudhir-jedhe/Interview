# Approach 3 – Using Array.from()

### **Approach 3 – Using Array.from()**

```javascript
const arr = [10, 20, 30, 40, 50];

const result = Array.from(
  { length: 3 },
  (_, index) => arr[index + 1]
);

console.log(result);
// [20, 30, 40]
```

Useful when you want to generate a new array based on a calculated range.

