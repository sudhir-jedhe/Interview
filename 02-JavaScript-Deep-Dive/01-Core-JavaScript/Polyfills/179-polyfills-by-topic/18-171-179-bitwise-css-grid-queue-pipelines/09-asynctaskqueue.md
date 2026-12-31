# Asynctaskqueue

**179. `AsyncTaskQueue**`

```javascript
class AsyncTaskQueue {
  constructor(concurrency) {
    this.concurrency = concurrency;
    this.running = 0;
    this.queue = [];
  }
  push(asyncTask) {
    return new Promise((resolve, reject) => {
      this.queue.push({ task: asyncTask, resolve, reject });
      this._next();
    });
  }
  _next() {
    while (this.running < this.concurrency && this.queue.length) {
      const { task, resolve, reject } = this.queue.shift();
      this.running++;
      task()
        .then(resolve, reject)
        .finally(() => {
          this.running--;
          this._next();
        });
    }
  }
}
```
