# Eventemitter

**16. `EventEmitter**`

```javascript
class EventEmitter {
  constructor() {
    this.events = new Map();
  }
  subscribe(name, cb) {
    if (!this.events.has(name)) this.events.set(name, new Set());
    const set = this.events.get(name);
    set.add(cb);
    return {
      release: () => {
        set.delete(cb);
        if (!set.size) this.events.delete(name);
      },
    };
  }
  emit(name, ...args) {
    const set = this.events.get(name);
    if (set) set.forEach((cb) => cb(...args));
  }
}
```

