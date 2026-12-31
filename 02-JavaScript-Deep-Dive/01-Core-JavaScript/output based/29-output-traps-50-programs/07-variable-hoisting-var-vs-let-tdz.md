# Variable Hoisting: var vs. let (TDZ) (4.26.27 AM.jpg)

### 7. Variable Hoisting: `var` vs. `let` (TDZ) (`4.26.27 AM.jpg`)

```javascript
function showData() {
  console.log("variable name is ", name);
  console.log("variable name is ", age);
  var name = "Noren Red";
  let age = 999;
}

showData();

```

* **Line 2 (`name`):** `var name` hoists and initializes to `undefined` $\rightarrow$ logs `"variable name is undefined"`.
* **Line 3 (`age`):** `let age` hoists into the **Temporal Dead Zone (TDZ)** uninitialized. Referencing `age` throws a runtime ReferenceError before lines 4–5 execute.
* **Output:**

```text
variable name is  undefined
ReferenceError: Cannot access 'age' before initialization

```

---

