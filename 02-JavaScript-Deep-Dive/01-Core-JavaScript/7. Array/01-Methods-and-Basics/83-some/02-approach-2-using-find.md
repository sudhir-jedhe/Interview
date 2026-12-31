# Approach 2 – Using find()

### **Approach 2 – Using **`find()`

```javascript
function customSome(arr, callback) {
  return arr.find(callback) !== undefined;
}
```

This is **not equivalent** to `some()`.

For example:

```javascript
const arr = [undefined];

console.log(arr.some(x => x === undefined)); // true
console.log(arr.find(x => x === undefined) !== undefined); // false
```

`find()` returns the matching element, which itself could be `undefined`. Use `some()` when you only need a boolean.

