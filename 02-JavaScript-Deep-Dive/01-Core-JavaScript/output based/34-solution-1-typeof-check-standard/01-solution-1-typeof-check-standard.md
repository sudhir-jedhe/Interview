# Solution 1: typeof check (Standard)

### Solution 1: `typeof` check (Standard)

```javascript
function add(n1, n2) {
  if (typeof n1 !== "number" || typeof n2 !== "number") {
    throw new TypeError("Both arguments must be numbers");
  }
  return n1 + n2;
}

console.log(add(23, 23));   // 46
console.log(add("a", 23));  // Uncaught TypeError: Both arguments must be numbers

```

---

