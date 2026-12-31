# Implement MutationObserver Mock

### 274. Implement `MutationObserver` Mock

Tracks DOM tree mutations (attributes, child list, and character data modifications).

```javascript
class MyMutationObserver {
  constructor(callback) {
    this.callback = callback;
    this.observed = new Map();
    this.queue = [];
  }

  observe(target, options = {}) {
    if (!(target instanceof Node)) {
      throw new TypeError('Target must be a Node');
    }
    this.observed.set(target, options);
  }

  disconnect() {
    this.observed.clear();
    this.queue = [];
  }

  takeRecords() {
    const records = [...this.queue];
    this.queue = [];
    return records;
  }

  recordMutation(record) {
    if (this.observed.has(record.target)) {
      this.queue.push(record);
      queueMicrotask(() => {
        if (this.queue.length > 0) {
          const batch = this.takeRecords();
          this.callback(batch, this);
        }
      });
    }
  }
}

```

---

