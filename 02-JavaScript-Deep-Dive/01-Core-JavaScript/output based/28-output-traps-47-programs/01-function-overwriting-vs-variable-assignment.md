# Function Overwriting vs Variable Assignment (Screenshot 2026-08-24 at 5.41.51 AM)

### 1. Function Overwriting vs Variable Assignment (`Screenshot 2026-08-24 at 5.41.51 AM`)

**Code:**

```javascript
var x = 1;
console.log(x);
function x() {
  console.log("2");
}
x();

```

* **Output:**

```text
1
TypeError: x is not a function

```

* **Explanation:**

1. Function declaration `function x() {}` is hoisted first.
2. `var x` declaration is hoisted (no-op because identifier `x` already exists).
3. At runtime, line 1 (`var x = 1`) executes and assigns the number `1` to `x`.
4. `console.log(x)` logs `1`.
5. Line 6 (`x()`) attempts to invoke `1` as a function, throwing a `TypeError: x is not a function`.

---

