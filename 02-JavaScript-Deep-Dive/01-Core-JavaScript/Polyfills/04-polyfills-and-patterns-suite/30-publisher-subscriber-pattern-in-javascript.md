# Publisher-Subscriber Pattern in JavaScript

### 4. **Publisher-Subscriber Pattern in JavaScript**

As discussed, the Publisher-Subscriber pattern decouples the component that produces events (publisher) from the component that consumes them (subscriber). It’s great for scenarios where multiple parts of an application need to react to an event or state change.

#### Example

```javascript
class EventBus {
  constructor() {
    this.listeners = {};
  }

  subscribe(event, callback) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  publish(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(data));
    }
  }
}

const bus = new EventBus();
bus.subscribe('message', (data) => console.log(`Received: ${data}`));
bus.publish('message', 'Hello, world!'); // Output: Received: Hello, world!
```

This pattern is commonly used in event-driven architectures.

---

