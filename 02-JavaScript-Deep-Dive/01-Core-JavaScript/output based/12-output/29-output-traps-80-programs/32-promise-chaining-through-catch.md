# Promise Chaining through .catch() (9.01.08 PM.png)

### 3. Promise Chaining through `.catch()` (`9.01.08 PM.png`)

```javascript
const P1 = new Promise((resolve) => {
  resolve("Done");
});

P1.then(() => {
  return 10;
})
  .catch()
  .then((data) => {
    console.log(data);
  });

```

* **Execution Flow:**

1. `P1` resolves with `"Done"`.
2. First `.then()` executes and returns `10` (a resolved promise with value `10`).
3. `.catch()` is bypassed because no error occurred in the chain; it passes the resolved value `10` straight through.
4. The next `.then((data) => ...)` receives `10`.

* **Output:** `10`

---

