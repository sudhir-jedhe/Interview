# Array vs. Falsy Loose Comparison (4.11.37 AM.png)

### 6. Array vs. Falsy Loose Comparison (`4.11.37 AM.png`)

```javascript
console.log(false == []);
console.log(false == ![]);

```

* **Line 1 (`false == []`):**

1. `false` coerces to number `0`.
2. `[]` coerces via `.toString()` to `""`, then to number `0`.
3. `0 == 0` $\rightarrow$ **`true`**.

* **Line 2 (`false == ![]`):**

1. `[]` is an object (truthy), so `![]` evaluates to `false`.
2. `false == false` $\rightarrow$ **`true`**.

* **Output:**

```text
true
true

```

---

