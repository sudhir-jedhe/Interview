# Function Declaration vs. var Re-declaration Hoisting (10.33.16 PM.png)

### 6. Function Declaration vs. `var` Re-declaration Hoisting (`10.33.16 PM.png`)

```javascript
function add() {
  return 2 + 2;
}

var add;

console.log(add);

```

* **Concept:** Function declarations take precedence over `var` declarations during the compilation/hoisting phase. An uninitialized `var add;` statement does **not** overwrite the existing function definition in memory.
* **Output:** `[Function: add]`

---

