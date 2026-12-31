# Implement event emitter in JavaScript

## **21. Implement event emitter in JavaScript**

**Problem:** Implement `on`, `off`, `emit` and `once`.

```javascript
class EventEmitter {
  constructor() {
    this.events = new Map();
  }

  on(event, callback) {
    if (!this.events.has(event)) {
      this.events.set(event, new Set());
    }

    this.events.get(event).add(callback);

    return () => this.off(event, callback);
  }

  off(event, callback) {
    const listeners = this.events.get(event);

    if (!listeners) return;

    listeners.delete(callback);

    if (listeners.size === 0) {
      this.events.delete(event);
    }
  }

  emit(event, ...args) {
    const listeners = this.events.get(event);

    if (!listeners) return;

    [...listeners].forEach((callback) => {
      callback(...args);
    });
  }

  once(event, callback) {
    const wrapper = (...args) => {
      this.off(event, wrapper);
      callback(...args);
    };

    this.on(event, wrapper);
  }
}

const emitter = new EventEmitter();

emitter.on("message", (data) => {
  console.log(data);
});

emitter.emit("message", "Hello");
```

**Production improvements:**

- Error isolation so one listener doesn't stop others.
- Listener count.
- Maximum listener warning.
- Support `once` listener cleanup.
- Define behavior when listeners are added or removed during emission.

