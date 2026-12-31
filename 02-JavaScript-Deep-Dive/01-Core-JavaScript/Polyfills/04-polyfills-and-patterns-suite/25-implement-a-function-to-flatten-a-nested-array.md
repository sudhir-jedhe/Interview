# Implement a Function to Flatten a Nested Array

### 25. **Implement a Function to Flatten a Nested Array**

#### Example

```javascript
function flatten(arr) {
  return arr.reduce((acc, val) => {
    return Array.isArray(val) ? acc.concat(flatten(val)) : acc.concat(val);
  }, []);
}

const nestedArr = [1, [2, 3, [4, 5]], 6];
console.log(flatten(nestedArr)); // [1, 2, 3, 4, 5, 6]
```

---

