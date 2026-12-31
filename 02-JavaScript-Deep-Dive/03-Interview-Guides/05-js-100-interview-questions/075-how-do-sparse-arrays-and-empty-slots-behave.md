# Question 75: How do sparse arrays and empty slots behave differently from array elements w

### Question 75: How do sparse arrays and empty slots behave differently from array elements whose value is `undefined`?

- **Category:** Code Output | **Level:** Advanced
- **Direct Answer:** An empty slot (hole) means the numeric index property does not exist on the array object at all, whereas an explicit `undefined` element is an existing own property holding `undefined`—and higher-order array methods skip holes.
- **Detailed Explanation:**
- Methods like `map()`, `forEach()`, `filter()`, and `reduce()` check `HasProperty(arr, index)` and skip missing indices entirely, preserving holes in `map()`.
- Conversely, `for...of`, `[...arr]`, `Array.from(arr)`, and `includes(undefined)` iterate by `length` and treat holes as `undefined`.

- **Example:**

```javascript
const sparse = [, 2];
const dense = [undefined, 2];

console.log(0 in sparse, 0 in dense); // false true
console.log(sparse.map((x) => x * 2)); // [ <1 empty item>, 4 ]
console.log(dense.map((x) => x * 2)); // [ NaN, 4 ]
```

- **Interview Signal:** Focus on **property existence** (`0 in arr`), not just the result of indexing `arr[0]`.

---

