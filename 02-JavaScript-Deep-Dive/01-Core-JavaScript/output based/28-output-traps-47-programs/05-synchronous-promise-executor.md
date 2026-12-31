# Synchronous Promise Executor (Screenshot 2026-08-24 at 5.42.20 AM)

### 5. Synchronous Promise Executor (`Screenshot 2026-08-24 at 5.42.20 AM`)

**Code:**

```javascript
new Promise(() => {
  console.log("d");
});
console.log("s");

```

* **Output:**

```text
d
s

```

* **Explanation:**
* The executor function passed to `new Promise(...)` runs **synchronously** when the promise is instantiated.
* `"d"` logs first, followed immediately by `"s"`.

---

