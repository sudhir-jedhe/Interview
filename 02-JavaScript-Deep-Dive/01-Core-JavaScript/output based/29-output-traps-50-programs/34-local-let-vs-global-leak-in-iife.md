# Local let vs. Global Leak in IIFE (4.23.28 AM.png)

### 5. Local `let` vs. Global Leak in IIFE (`4.23.28 AM.png`)

```javascript
(() => {
  let x = (y = 10);
})();

console.log(typeof x);
console.log(typeof y);

```

* **Explanation:** `y = 10` assigns to an undeclared identifier, leaking to the global object (`window.y = 10`). `let x` is block-scoped inside the IIFE.
* Outside the IIFE: `x` is out of scope (`typeof x === "undefined"`), while `y` is accessible (`typeof y === "number"`).
* **Output:**

```text
undefined
number

```

---

