# Why do memory leaks happen?

## **7. Why do memory leaks happen?**

A memory leak occurs when objects that are no longer needed remain reachable.

Common React causes:

- Unremoved event listeners.
- Unclosed WebSockets.
- Uncleaned timers.
- Subscriptions without cleanup.
- Unbounded caches.
- Closures retaining large objects.

Example:

```javascript
useEffect(() => {
  const socket = new WebSocket(url);

  return () => {
    socket.close();
  };
}, [url]);
```

The cleanup ensures the old connection is closed when the effect is replaced or the component unmounts.

