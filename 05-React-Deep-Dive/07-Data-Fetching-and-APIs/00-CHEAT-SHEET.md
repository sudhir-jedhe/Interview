# React Data Fetching, Retries & Real-Time — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Parent Track:** [../README.md](../README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. Race Condition & Cleanup Pattern

```js
useEffect(() => {
  const ctrl = new AbortController();
  fetch(`/api/search?q=${query}`, { signal: ctrl.signal })
    .then((r) => {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(setData)
    .catch((err) => {
      if (err.name !== "AbortError") setError(err);
    });
  return () => ctrl.abort();
}, [query]);
```

## 2. Production Essentials

- Prefer **TanStack Query / RTK Query** over manual `useEffect` fetch boilerplate (deduping, caching, retries, window-focus refetch).
- Use **exponential backoff + jitter** on retryable 5xx/429 errors — never retry 400/401/403!
