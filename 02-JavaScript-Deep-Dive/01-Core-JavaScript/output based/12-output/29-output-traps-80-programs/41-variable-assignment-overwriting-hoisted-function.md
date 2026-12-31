# Variable Assignment Overwriting Hoisted Function (8.58.33 PM.png)

### 3. Variable Assignment Overwriting Hoisted Function (`8.58.33 PM.png`)

```javascript
var show = 1;
console.log(show);

function show() {
  console.log("🤡");
}

console.log(show);

```

* **Step-by-step:**

1. **Hoisting Phase:** `function show() {}` is hoisted with its definition. `var show` is also hoisted (ignored because the identifier already exists).
2. **Execution Phase:**

* `show = 1` assigns the number `1` to `show`, overwriting the function in memory.
* `console.log(show)` logs `1`.
* `console.log(show)` logs `1` again.

* **Output:**

```text
1
1

```

---

