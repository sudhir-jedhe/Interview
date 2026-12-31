# Fake Timer (setTimeout)

**36. Fake Timer (`setTimeout`)**

```javascript
class FakeTimer {
  constructor() {
    this.now = 0;
    this.id = 1;
    this.queue = [];
  }
  install() {
    window.setTimeout = (fn, delay = 0, ...args) => {
      const entry = { id: this.id++, fn, time: this.now + delay, args };
      this.queue.push(entry);
      this.queue.sort((a, b) => a.time - b.time || a.id - b.id);
      return entry.id;
    };
    window.clearTimeout = (id) => {
      this.queue = this.queue.filter((t) => t.id !== id);
    };
    Date.now = () => this.now;
  }
  tick() {
    while (this.queue.length) {
      const next = this.queue.shift();
      this.now = next.time;
      next.fn(...next.args);
    }
  }
}
```

