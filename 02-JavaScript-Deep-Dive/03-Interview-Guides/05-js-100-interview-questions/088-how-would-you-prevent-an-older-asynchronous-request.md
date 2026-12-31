# Question 88: How would you prevent an older asynchronous request from overwriting a newer 

### Question 88: How would you prevent an older asynchronous request from overwriting a newer result in a JavaScript UI?

- **Category:** Scenario | **Level:** Advanced
- **Direct Answer:** Combine cooperative cancellation (`AbortController`) to save bandwidth with a monotonic **request sequence ID** (or `ignore` cleanup flag) so stale responses that still resolve are discarded before committing to UI state.
- **Detailed Explanation:**
- Network responses arrive out of order. Even when calling `controller.abort()`, a response might already be queued in the microtask queue when the next request fires.
- Checking `if (requestId !== latestRequestId) return;` guarantees last-write-wins consistency based on initiation order rather than network arrival order.

- **Example:**

```javascript
let latestId = 0;
let activeController = null;

async function search(query) {
  activeController?.abort();
  activeController = new AbortController();
  const requestId = ++latestId;

  const res = await fetch(`/search?q=${query}`, {
    signal: activeController.signal,
  });
  const data = await res.json();

  if (requestId !== latestId) return; // Discard stale response
  renderResults(data);
}
```

- **Senior Framing:** Cancellation is a resource optimization; a commit/version guard is the correctness guarantee against race conditions.

---

