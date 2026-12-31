# Create a Fake setTimeout() (Mock Clock)

### 36. Create a Fake `setTimeout()` (Mock Clock)

```javascript
class FakeTimer {
  constructor() {
    this.originalSetTimeout = window.setTimeout;
    this.originalClearTimeout = window.clearTimeout;
    this.originalDateNow = Date.now;

    this.currentTime = 0;
    this.timerId = 1;
    this.queue = [];
  }

  install() {
    this.currentTime = 0;
    this.queue = [];

    window.setTimeout = (callback, delay = 0, ...args) => {
      const id = this.timerId++;
      this.queue.push({
        id,
        triggerTime: this.currentTime + delay,
        callback: () => callback(...args),
      });
      this.queue.sort((a, b) => a.triggerTime - b.triggerTime || a.id - b.id);
      return id;
    };

    window.clearTimeout = (id) => {
      this.queue = this.queue.filter((timer) => timer.id !== id);
    };

    Date.now = () => this.currentTime;
  }

  uninstall() {
    window.setTimeout = this.originalSetTimeout;
    window.clearTimeout = this.originalClearTimeout;
    Date.now = this.originalDateNow;
  }

  tick() {
    while (this.queue.length > 0) {
      const current = this.queue.shift();
      this.currentTime = current.triggerTime;
      current.callback();
    }
  }
}

```

---

