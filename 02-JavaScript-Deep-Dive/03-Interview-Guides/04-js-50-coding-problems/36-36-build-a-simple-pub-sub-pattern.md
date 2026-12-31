# Build a simple pub-sub pattern

## **36. Build a simple pub-sub pattern**

```javascript
class PubSub {
  constructor() {
    this.events = new Map();
  }

  subscribe(event, callback) {
    if (!this.events.has(event)) {
      this.events.set(event, new Set());
    }

    this.events.get(event).add(callback);

    return () => this.unsubscribe(event, callback);
  }

  unsubscribe(event, callback) {
    const listeners = this.events.get(event);

    if (!listeners) return;

    listeners.delete(callback);

    if (listeners.size === 0) {
      this.events.delete(event);
    }
  }

  publish(event, data) {
    const listeners = this.events.get(event);

    if (!listeners) return;

    [...listeners].forEach((callback) => {
      callback(data);
    });
  }
}

const pubsub = new PubSub();

const unsubscribe = pubsub.subscribe("orderUpdated", (data) =>
  console.log(data),
);

pubsub.publish("orderUpdated", {
  status: "Preparing",
});

unsubscribe();
```

**Optimization:** Snapshot listeners before iterating so changes during publication don't unexpectedly alter the iteration. Add listener error isolation and one-time subscription support for production use.

