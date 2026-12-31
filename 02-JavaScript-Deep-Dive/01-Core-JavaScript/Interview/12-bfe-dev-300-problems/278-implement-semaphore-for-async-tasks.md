# Implement Semaphore for Async Tasks

### 278. Implement Semaphore for Async Tasks

Coordinates concurrent access to shared resources by managing acquired lock permits.

```javascript
class Semaphore {
  constructor(maxConcurrency) {
    this.maxConcurrency = maxConcurrency;
    this.current = 0;
    this.waitingQueue = [];
  }

  async acquire() {
    if (this.current < this.maxConcurrency) {
      this.current++;
      return;
    }

    return new Promise((resolve) => {
      this.waitingQueue.push(resolve);
    });
  }

  release() {
    this.current--;
    if (this.waitingQueue.length > 0) {
      this.current++;
      const nextResolver = this.waitingQueue.shift();
      nextResolver();
    }
  }

  async execute(task) {
    await this.acquire();
    try {
      return await task();
    } finally {
      this.release();
    }
  }
}

```

---

