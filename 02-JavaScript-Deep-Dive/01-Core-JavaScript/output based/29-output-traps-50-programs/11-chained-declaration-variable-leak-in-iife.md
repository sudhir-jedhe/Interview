# Chained Declaration Variable Leak in IIFE (4.26.35 AM.png)

### 2. Chained Declaration Variable Leak in IIFE (`4.26.35 AM.png`)

```javascript
(function () {
  var a = (b = 3);
})();

console.log("a defined? " + (typeof a !== "undefined"));
console.log("b defined? " + (typeof b !== "undefined"));

```

* **Explanation:** `b = 3` is an undeclared assignment that leaks to the global `window` object. `var a` is function-scoped inside the IIFE.
* Outside the IIFE, `a` is not defined (`typeof a === "undefined"`), while `b` is accessible on the global scope (`typeof b === "number"`).
* **Output:**

```text
a defined? false
b defined? true

```

---

