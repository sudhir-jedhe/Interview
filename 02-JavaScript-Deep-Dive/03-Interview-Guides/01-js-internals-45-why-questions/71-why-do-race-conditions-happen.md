## **26. Why do race conditions happen?**

Because independent asynchronous operations can finish in a different order from their starting order.

Example:

```plaintext
Search: React
Request A starts

Search: Redux
Request B starts

Request B completes
Request A completes
```

Without protection, Request A might overwrite the latest Redux results.

Solutions:

- AbortController.
- Request IDs.
- Latest-query checks.
- Query libraries with query-key isolation.

# **7. DOM and React Architecture**

