# 1. What is the output?

```javascript
console.log(a);
var a = 10;

console.log(b);
let b = 20;
```

> **Output:**

```text
undefined
ReferenceError
```

**Explanation**

- `var` is hoisted and initialized with `undefined`.
- `let` is hoisted but stays in the **Temporal Dead Zone (TDZ)** until its declaration.

---

