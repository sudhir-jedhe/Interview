# Implement the Publisher-Subscriber Pattern in JavaScript

### 12. **Implement the Publisher-Subscriber Pattern in JavaScript**

The Publisher-Subscriber pattern allows decoupling of components. A publisher emits events, and subscribers listen for them.

#### Implementation

```javascript
class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, listener) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(listener);
  }

  emit(event, ...args) {
    if (this.events[event]) {
      this.events[event].forEach(listener => listener(...args));
    }
  }

  off(event, listener) {
    if (this.events[event]) {
      this.events[event] = this.events[event].filter(fn => fn !== listener);
    }
  }
}

const emitter = new EventEmitter();

// Subscriber
emitter.on('greet', (name) => {
  console.log(`Hello, ${name}`);
});

// Publisher
emitter.emit('greet', 'Alice'); // Output: Hello, Alice
emitter.emit('greet', 'Bob');   // Output: Hello, Bob
```

---

