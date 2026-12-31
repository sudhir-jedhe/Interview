# Event Loop (setTimeout vs Synchronous Log) (Screenshot 2026-08-24 at 5.42.36 AM)

### 3. Event Loop (`setTimeout` vs Synchronous Log) (`Screenshot 2026-08-24 at 5.42.36 AM`)

**Code:**

```javascript
setTimeout(() => {
  console.log("1");
}, 0);

console.log("2");

```

* **Output:**

```text
2
1

```

* **Explanation:**
* `console.log("2")` runs immediately on the synchronous call stack.
* The `setTimeout` callback enters the macrotask queue and executes only after the current synchronous execution frame completes.

---

