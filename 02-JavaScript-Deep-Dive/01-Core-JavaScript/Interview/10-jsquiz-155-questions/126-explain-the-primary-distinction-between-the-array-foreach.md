# Explain the primary distinction between the Array.forEach() loop and Array.map() method, a

### 7. **Explain the primary distinction between the `Array.forEach()` loop and `Array.map()` method, as well as when to choose one over the other.**

- **`forEach()`**: Executes a function once for each element in an array. It does not return anything.
- **`map()`**: Creates a new array populated with the results of calling a function on each element of the original array.

Use **`forEach()`** when you want to perform side effects (like logging) without needing a return value. Use **`map()`** when you need to transform an array and return a new array.

**Example:**

```javascript
const arr = [1, 2, 3];

// forEach
arr.forEach((item) => console.log(item * 2)); // No return value

// map
const doubled = arr.map((item) => item * 2); // Returns a new array: [2, 4, 6]
```

---

