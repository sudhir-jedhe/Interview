# Promise Error Recovery Flow (10.46.49 PM.png)

### 5. Promise Error Recovery Flow (`10.46.49 PM.png`)

```javascript
const promise = new Promise((_, reject) => {
  reject();
});

const res = promise
  .then(() => {
    console.log('then');
  })
  .catch(() => {
    console.log('catch');
  })
  .then((data) => {
    console.log('then after catch');
  });

```

* **Execution Flow:**

1. `promise` is rejected immediately.
2. The first `.then()` is skipped because of the rejection.
3. The `.catch()` handles the error, executes its callback, and logs `'catch'`.
4. Since the `.catch()` callback completes without throwing another error, it implicitly returns a resolved promise (`undefined`).
5. The chained `.then()` runs next and logs `'then after catch'`.

* **Output:**

```text
catch
then after catch

```

---

