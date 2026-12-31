# Async Function Execution Order & Event Loop (4.11.28 AM.png)

### 4. Async Function Execution Order & Event Loop (`4.11.28 AM.png`)

```javascript
console.log('A');

(async function() {
  const x = await 5;
  console.log("C");
})();

console.log("B");

```

* **Step-by-step:**

1. `console.log('A')` runs synchronously $\rightarrow$ Logs: `'A'`.
2. The async IIFE starts; `await 5` wraps `5` in a resolved promise and pauses the IIFE, queuing `console.log("C")` into the **Microtask Queue**.
3. Synchronous execution continues $\rightarrow$ `console.log("B")` runs $\rightarrow$ Logs: `'B'`.
4. The call stack clears; the microtask queue executes $\rightarrow$ Logs: `'C'`.

* **Output:**

```text
A
B
C

```

---

