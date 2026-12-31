# Approach 1 – Built-in sort with a callback

### **Approach 1 – Built-in sort with a callback**

Best for simple cases

```javascript
function sortBy(arr, fn) {
  return arr.slice().sort((a, b) => fn(a) - fn(b));
}
```

Example:

```javascript
const arr = [
  { x: 1 },
  { x: 0 },
  { x: -1 }
];

console.log(sortBy(arr, item => item.x));
```

Output:

```javascript
[
  { x: -1 },
  { x: 0 },
  { x: 1 }
]
```

**How it works:**

- `slice()` creates a shallow copy.
- `sort()` sorts the copied array.
- `fn(a)` calculates the sort key for the first element.
- `fn(b)` calculates the sort key for the second element.
- Subtraction determines ascending numerical order.

