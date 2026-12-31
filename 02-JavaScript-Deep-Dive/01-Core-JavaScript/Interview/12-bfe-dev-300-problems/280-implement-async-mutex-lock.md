# Implement Async Mutex Lock

### 280. Implement Async Mutex Lock

Provides mutual exclusion for critical sections across asynchronous JavaScript operations.

```javascript
class Mutex {
  constructor() {
    this.locked = false;
    this.queue = [];
  }

  async acquire() {
    return new Promise((resolve) => {
      if (!this.locked) {
        this.locked = true;
        resolve(this._createReleaser());
      } else {
        this.queue.push(() => {
          this.locked = true;
          resolve(this._createReleaser());
        });
      }
    });
  }

  _createReleaser() {
    let released = false;
    return () => {
      if (released) return;
      released = true;
      this.locked = false;

      if (this.queue.length > 0) {
        const next = this.queue.shift();
        next();
      }
    };
  }

  async runExclusive(callback) {
    const release = await this.acquire();
    try {
      return await callback();
    } finally {
      release();
    }
  }
}

```

