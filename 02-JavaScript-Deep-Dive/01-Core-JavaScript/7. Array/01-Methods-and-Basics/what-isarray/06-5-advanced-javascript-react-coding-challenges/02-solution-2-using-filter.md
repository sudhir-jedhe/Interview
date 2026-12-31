# Solution 2: Using filter()

### **Solution 2: Using **`filter()`

```javascript
function removeHoles(array) {
    return array.filter((_, index) =>
        Object.hasOwn(array, index)
    );
}
```

Why does this work?

`filter()` already skips holes. The callback is called for explicit `undefined` values, so those values remain in the result.

