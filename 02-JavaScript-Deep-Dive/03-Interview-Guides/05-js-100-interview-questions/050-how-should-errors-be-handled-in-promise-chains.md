# Question 50: How should errors be handled in Promise chains and async/await code?

### Question 50: How should errors be handled in Promise chains and `async`/`await` code?

- **Category:** Scenario | **Level:** Intermediate
- **Direct Answer:** Catch errors at the layer that can recover, fall back, or enrich context; rethrow unrecoverable errors so callers know the operation failed, and use `finally` for cleanup.
- **Detailed Explanation:**
- An `async` function converts uncaught exceptions into rejected Promises, making `try/catch` and `.catch()` interoperable.
- Avoid empty `catch {}` blocks that swallow errors silently and leave application state inconsistent.
- Use `finally` to reset loading spinners or release resources without altering the resolved value or error.

- **Example:**

```javascript
async function fetchProfile(id) {
  setLoading(true);
  try {
    const res = await fetch(`/users/${id}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("Profile fetch failed:", err);
    throw err; // Propagate so UI can display an error state
  } finally {
    setLoading(false);
  }
}
```

- **Production Framing:** Separate operational recovery/fallbacks, logging/telemetry, and error propagation rather than wrapping every line blindly in `try/catch`.

---

