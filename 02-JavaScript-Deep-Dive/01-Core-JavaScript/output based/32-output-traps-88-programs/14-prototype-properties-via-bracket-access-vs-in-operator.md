# Prototype Properties via Bracket Access vs. in Operator (4.10.28 AM.png)

### 5. Prototype Properties via Bracket Access vs. `in` Operator (`4.10.28 AM.png`)

```javascript
const key = "constructor";
const obj = {};

if (obj[key]) {
  console.log("Hello Admin");
} else {
  console.log("Hello Guest");
}

if (key in obj) {
  console.log("Hello Admin");
} else {
  console.log("Hello Guest");
}

```

* **First check (`obj['constructor']`):** Looks up the prototype chain to `Object.prototype.constructor` (which points to `function Object() {}`). Functions are **truthy** $\rightarrow$ logs `"Hello Admin"`.
* **Second check (`'constructor' in obj`):** The `in` operator checks both own and inherited prototype properties $\rightarrow$ evaluates to **`true`** $\rightarrow$ logs `"Hello Admin"`.
* **Output:**

```text
Hello Admin
Hello Admin

```

---

