# typeof Immediately Invoked Arrow Function (4.24.17 AM.png)

### 8. `typeof` Immediately Invoked Arrow Function (`4.24.17 AM.png`)

```javascript
function sayHi() {
  return (() => 0)();
}

console.log(typeof sayHi());

```

* **Step-by-step:**

1. `sayHi()` executes and returns the result of invoking `(() => 0)()`, which evaluates to number `0`.
2. `typeof 0` evaluates to `"number"`.

* **Output:** `"number"`

---

