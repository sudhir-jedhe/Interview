# Approach 3: Object.prototype.toString()

### **Approach 3: Object.prototype.toString()**

```javascript
function isArray(value) {
    return Object.prototype.toString.call(value) === "[object Array]";
}
```

This can identify cross-realm arrays, but it is not as reliable as `Array.isArray()` because `Symbol.toStringTag` can affect the result.

```javascript
const fakeArray = {
    [Symbol.toStringTag]: "Array"
};

console.log(
    Object.prototype.toString.call(fakeArray)
);
// "[object Array]"

console.log(Array.isArray(fakeArray));
// false
```

