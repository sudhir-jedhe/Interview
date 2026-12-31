# Synchronous clearTimeout (Screenshot 2026-08-24 at 5.43.13 AM)

### 3. Synchronous `clearTimeout` (`Screenshot 2026-08-24 at 5.43.13 AM`)

**Snippet:**

```javascript
let timer = setTimeout(() => {
  console.log("hello");
}, 0);

clearTimeout(timer);

```

* **Output:** *(Nothing is logged)*
* **Explanation:**
* `clearTimeout(timer)` runs synchronously on the call stack before the macrotask queue can process the `setTimeout` callback, cancelling its execution.

---

