# Approach 2: Fluent Queue Pipeline (Synchronous Chaining, Async Execution)

### Approach 2: Fluent Queue Pipeline (Synchronous Chaining, Async Execution)

If you want the clean syntax of **dot-chaining without `await` at every step** (e.g., `calc.add(10).subtract(2).value()`), you can push tasks onto an internal Promise queue and defer execution until the end of the chain.

```javascript
class AsyncQueueCalculator {
  constructor(initialValue = 0) {
    // Start the queue resolved with initial state
    this.queue = Promise.resolve(initialValue);
  }

  _delay(ms = 500) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  add(val) {
    this.queue = this.queue.then(async (total) => {
      await this._delay();
      return total + val;
    });
    return this; // Returns `this` synchronously so methods can be dot-chained
  }

  subtract(val) {
    this.queue = this.queue.then(async (total) => {
      await this._delay();
      return total - val;
    });
    return this;
  }

  multiply(val) {
    this.queue = this.queue.then(async (total) => {
      await this._delay();
      return total * val;
    });
    return this;
  }

  // Final terminal method to execute the queue and return the value
  async value() {
    return await this.queue;
  }
}

// Usage: Synchronous-looking method chaining!
const calc = new AsyncQueueCalculator(0);

calc.add(10)
    .subtract(2)
    .multiply(5)
    .value()
    .then((result) => console.log(result)); // Output after 1.5s: 40

```

---

