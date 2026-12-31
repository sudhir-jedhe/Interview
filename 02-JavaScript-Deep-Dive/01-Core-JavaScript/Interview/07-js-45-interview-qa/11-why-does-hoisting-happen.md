# Why does hoisting happen?

#### 11. Why does hoisting happen?

During the **Creation Phase** of an Execution Context (before any code actually runs line-by-line), the JavaScript engine scans the code, sets aside memory for variable declarations, and registers function declarations in the environment record.

Hoisting was designed into the language so that function declarations could be called before their visual definition in code, enabling cleaner code organization and supporting mutual recursion.

```javascript
// Function is usable before declaration line due to creation phase hoisting
console.log(square(5)); // Output: 25

function square(n) {
  return n * n;
}

```

---

