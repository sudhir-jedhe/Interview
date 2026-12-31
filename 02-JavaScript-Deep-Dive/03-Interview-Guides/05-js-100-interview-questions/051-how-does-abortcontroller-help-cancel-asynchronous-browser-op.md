# Question 51: How does AbortController help cancel asynchronous browser operations such as 

### Question 51: How does `AbortController` help cancel asynchronous browser operations such as `fetch`?

- **Category:** Practical | **Level:** Intermediate
- **Direct Answer:** `AbortController` provides an `AbortSignal` passed to supported APIs like `fetch`; calling `controller.abort()` marks the signal aborted and causes the operation to reject with an `AbortError`.
- **Detailed Explanation:**
- Ideal for cancelling stale search-as-you-type requests, aborting work when a UI component unmounts, or implementing request timeouts (`AbortSignal.timeout(5000)`).
- Once aborted, a controller/signal remains aborted permanently—create a fresh `AbortController` for subsequent requests.

- **Example:**

```javascript
const controller = new AbortController();

fetch("/api/search?q=js", { signal: controller.signal })
  .then((r) => r.json())
  .catch((err) => {
    if (err.name === "AbortError") console.log("Request cancelled");
  });

controller.abort(); // Cancels in-flight fetch
```

- **Interview Distinction:** Promises themselves lack a native `.cancel()` method; `AbortSignal` provides standardized cooperative cancellation across Web and Node.js APIs.

---

