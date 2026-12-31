# Empty .then() Chain Return Value (4.18.11 AM.png)

### 6. Empty `.then()` Chain Return Value (`4.18.11 AM.png`)

```javascript
function task() {
  return new Promise((res) => {
    res("daata");
  });
}

const result = task().then();
console.log(result);

```

* **Concept:** Calling `.then()` with no handler functions acts as an identity pass-through, immediately returning a pending/resolved Promise wrapping the original value.
* **Output:** `Promise {<fulfilled>: "daata"}` *(or `Promise {<pending>}` depending on console evaluation timing)*.

---

