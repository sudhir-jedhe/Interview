# Duplicate Parameter Resolution in Non-Strict Functions (10.53.02 PM.png)

### 6. Duplicate Parameter Resolution in Non-Strict Functions (`10.53.02 PM.png`)

```javascript
function test(a, a) {
  console.log(a);
}

test(3);

```

* **Step-by-step:**

1. In non-strict mode, duplicate parameter names are resolved to the **last declared parameter**.
2. When calling `test(3)`, the first `a` gets `3`, and the second `a` gets `undefined`.
3. Inside the function body, referencing `a` refers to the second parameter (`undefined`).

* **Output:** `undefined`

---

