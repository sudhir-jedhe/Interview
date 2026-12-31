# Block-Scoped Catch Parameter (4.24.03 AM.png)

### 7. Block-Scoped Catch Parameter (`4.24.03 AM.png`)

```javascript
(() => {
  let x, y;
  try {
    throw new Error();
  } catch (x) {
    (x = 1), (y = 2);
    console.log(x);
  }
  console.log(x);
  console.log(y);
})();

```

* **Explanation:** The `catch (x)` parameter creates a **block-scoped `x**` inside the catch block that shadows the outer `let x`.
* `x = 1` only updates the local error parameter `x`.
* `y = 2` updates the outer `y`.
* Inside `catch`: `console.log(x)` logs `1`.
* Outside `catch`: outer `x` remains `undefined`, outer `y` is `2`.

* **Output:**

```text
1
undefined
2

```

---

