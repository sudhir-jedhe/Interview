# Why can memory leaks happen in JavaScript?

## **26. Why can memory leaks happen in JavaScript?**

A memory leak happens when objects are no longer needed but remain reachable.

Common causes:

- Global references.
- Unbounded caches.
- Event listeners.
- Timers.
- Closures retaining large objects.
- Unclosed subscriptions and sockets.

JavaScript uses garbage collection, but garbage collection cannot remove objects that are still reachable through references.

