# Comma Expression in Array Destructuring + typeof (10.34.57 PM.png)

### 7. Comma Expression in Array Destructuring + `typeof` (`10.34.57 PM.png`)

```javascript
var x = [typeof x, typeof y][1];
console.log(typeof typeof x);

```

* **Step-by-step:**

1. `typeof x`: Since `var x` is hoisted and uninitialized, it evaluates to `"undefined"`.
2. `typeof y`: `y` is undeclared, so `typeof` safely returns `"undefined"`.
3. `[ "undefined", "undefined" ][1]` assigns `"undefined"` (a string) to `x`.
4. `typeof x` is `"string"`.
5. `typeof "string"` is `"string"`.

* **Output:** `"string"`

---

