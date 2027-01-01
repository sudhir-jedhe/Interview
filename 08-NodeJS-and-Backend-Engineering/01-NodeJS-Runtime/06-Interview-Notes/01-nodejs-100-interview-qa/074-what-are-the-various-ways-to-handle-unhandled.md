# What are the various ways to handle unhandled exceptions in a Node.js process?

### 74. What are the various ways to handle unhandled exceptions in a Node.js process?

* Listen for `uncaughtException` and `unhandledRejection` on `process`.
* **Important:** Treat `uncaughtException` as non-recoverable. Log the error, cleanly release open resources (database connections, open sockets), and call `process.exit(1)`. Let process managers (e.g., PM2, Kubernetes) restart a fresh instance.

```javascript
process.on('uncaughtException', (err) => {
  console.error('Fatal crash:', err);
  // Perform emergency cleanup...
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Promise Rejection at:', promise, 'reason:', reason);
});

```

---

