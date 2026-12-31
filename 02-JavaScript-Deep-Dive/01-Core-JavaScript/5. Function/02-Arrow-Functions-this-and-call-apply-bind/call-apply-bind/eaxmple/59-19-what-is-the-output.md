# 19. What is the output?

```javascript
console.log(typeof a);

let a = 10;
```

> **Output:**

```text
ReferenceError
```

Many expect `"undefined"`, but `typeof` does **not** bypass the TDZ for `let` and `const`.

---

