# Default Return of async Functions (8.59.34 PM.png & 8.59.23 PM.png)

### 4. Default Return of `async` Functions (`8.59.34 PM.png` & `8.59.23 PM.png`)

* **No Return Statement (`8.59.34 PM.png`):** An empty `async function fetchData() {}` implicitly returns `undefined` wrapped in a Promise $\rightarrow$ **`Promise {<fulfilled>: undefined}`**.
* **Returning a Value (`8.59.23 PM.png`):** `async function fetchData() { return 1; }` wraps `1` in a resolved Promise $\rightarrow$ **`Promise {<fulfilled>: 1}`**.

---

