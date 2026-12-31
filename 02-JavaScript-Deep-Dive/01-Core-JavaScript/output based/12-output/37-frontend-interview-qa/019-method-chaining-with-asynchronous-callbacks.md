# Method Chaining with Asynchronous Callbacks

### 19. Method Chaining with Asynchronous Callbacks

To chain tasks sequentially with callbacks:

```javascript
class AsyncQueue {
  constructor() {
    this.queue = [];
    this.running = false;
  }

  task(fn) {
    this.queue.push(fn);
    if (!this.running) this.step();
    return this; // Enables chaining
  }

  step() {
    if (this.queue.length === 0) {
      this.running = false;
      return;
    }
    this.running = true;
    const nextFn = this.queue.shift();
    nextFn(() => this.step());
  }
}

// Usage:
new AsyncQueue()
  .task((done) => {
    setTimeout(() => { console.log("Task 1 completed"); done(); }, 500);
  })
  .task((done) => {
    setTimeout(() => { console.log("Task 2 completed"); done(); }, 200);
  });

```

---

