# Function Hoisting Inside Local Scope (10.38.36 PM.png)

### 8. Function Hoisting Inside Local Scope (`10.38.36 PM.png`)

```javascript
var foo = "🦁";

function showName() {
  foo = "🐼";
  return;
  function foo() {}
}

showName();
console.log(foo);

```

* **Step-by-step:**

1. Inside `showName()`, the local function declaration `function foo() {}` is hoisted to the top of the function's scope, creating a local variable `foo`.
2. `foo = "🐼"` assigns `"🐼"` to the **local** `foo` variable (not the global one).
3. The global `var foo` remains untouched.

* **Output:** `"🦁"`

---

