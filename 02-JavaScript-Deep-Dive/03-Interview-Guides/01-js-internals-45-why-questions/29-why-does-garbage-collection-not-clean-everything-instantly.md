# Why does garbage collection not clean everything instantly?

## **29. Why does garbage collection not clean everything instantly?**

Garbage collection is managed by the JavaScript runtime.

The runtime decides when collection should occur based on memory pressure, allocation patterns, and other implementation details.

Important concepts:

- Reachability.
- Mark-and-sweep.
- Generational collection.
- Incremental and concurrent collection.

Example:

```javascript
let data = {
  name: "React",
};

data = null;
```

The original object may become eligible for collection, but it is not necessarily removed immediately.

**Important:** Garbage collection is not a mechanism for cleaning up external resources such as WebSocket connections, event listeners, or subscriptions. Those need explicit lifecycle management.

