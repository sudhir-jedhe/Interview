# Chained Loose Equality Evaluations (10.31.18 PM.png)

### 5. Chained Loose Equality Evaluations (`10.31.18 PM.png`)

```javascript
console.log(2 == 2);
console.log(2 == 2 == 2);
console.log(2 == 2 == 2 == 0);

```

* **Line 1 (`2 == 2`):** `2 == 2` $\rightarrow$ **`true`**
* **Line 2 (`2 == 2 == 2`):**

1. `2 == 2` evaluates to `true`.
2. `true == 2` coerces `true` to `1` $\rightarrow$ `1 == 2` $\rightarrow$ **`false`**

* **Line 3 (`2 == 2 == 2 == 0`):**

1. `2 == 2 == 2` evaluates to `false` (from previous step).
2. `false == 0` coerces `false` to `0` $\rightarrow$ `0 == 0` $\rightarrow$ **`true`**

* **Output:**

```text
true
false
true

```

---

