# Multiple Variable Declaration with Comma vs. Global Leak (10.49.52 PM.png)

### 4. Multiple Variable Declaration with Comma vs. Global Leak (`10.49.52 PM.png`)

```javascript
function a() {
  var var1 = 1, var2 = 1;
}

function b() {
  var var1 = var2 = 1;
}

a();
b();

```

* **Function `a()`:** `var var1 = 1, var2 = 1;` uses the comma operator to declare **both** `var1` and `var2` locally within `a()`.
* **Function `b()`:** `var var1 = var2 = 1;` evaluates right-to-left:

1. `var2 = 1` assigns to undeclared `var2`, creating an implicit global variable (`window.var2 = 1`).
2. `var var1 = var2` declares `var1` locally.

* **Result:** After running, `window.var2` is accessible in the global scope with value `1`.

---

