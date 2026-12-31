# Microtask Delay via await in IIFE (8.58.46 PM.png)

### 5. Microtask Delay via `await` in IIFE (`8.58.46 PM.png`)

```javascript
(async function() {
  const data = await 1;
  console.log(data);
})();

console.log(2);

```

* **Step-by-step:**

1. The async IIFE starts executing synchronously.
2. `await 1` wraps `1` in a resolved promise and yields control back to the main thread, scheduling the remainder of the async function in the **Microtask Queue**.
3. Synchronous execution continues $\rightarrow$ `console.log(2)` runs first.
4. The microtask queue executes $\rightarrow$ `console.log(data)` runs.

* **Output:**

```text
2
1

```

---

