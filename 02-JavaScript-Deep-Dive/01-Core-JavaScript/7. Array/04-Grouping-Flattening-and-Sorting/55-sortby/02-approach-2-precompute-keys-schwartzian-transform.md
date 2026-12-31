# Approach 2 – Precompute keys (Schwartzian Transform)

### **Approach 2 – Precompute keys (Schwartzian Transform)**

Best when callback is expensive

```javascript
function sortBy(arr, fn) {
  return arr
    .map((item, index) => ({
      item,
      key: fn(item),
      index
    }))
    .sort((a, b) => a.key - b.key || a.index - b.index)
    .map(entry => entry.item);
}
```

Why use this approach?

JavaScript's sort comparator can execute multiple times for the same element. If `fn()` performs expensive calculations, repeatedly calling it wastes work.

Precomputation calls `fn()` exactly once per element.

Example:

```javascript
const users = [
  { name: "John", score: 80 },
  { name: "Alex", score: 60 },
  { name: "Sam", score: 90 }
];

const result = sortBy(users, user => user.score);

console.log(result);
```

Output:

```javascript
[
  { name: "Alex", score: 60 },
  { name: "John", score: 80 },
  { name: "Sam", score: 90 }
]
```

