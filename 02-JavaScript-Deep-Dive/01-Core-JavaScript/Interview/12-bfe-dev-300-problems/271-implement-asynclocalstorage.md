# Implement AsyncLocalStorage

### 271. Implement `AsyncLocalStorage`

Provides execution context tracking across asynchronous call chains using the `queueMicrotask` and Promise chain propagation model.

```javascript
class MyAsyncLocalStorage {
  constructor() {
    this.store = undefined;
  }

  getStore() {
    return this.store;
  }

  run(store, callback, ...args) {
    const previousStore = this.store;
    this.store = store;

    try {
      const result = callback(...args);
      if (result && typeof result.then === 'function') {
        return Promise.resolve(result).finally(() => {
          this.store = previousStore;
        });
      }
      this.store = previousStore;
      return result;
    } catch (err) {
      this.store = previousStore;
      throw err;
    }
  }

  exit(callback, ...args) {
    return this.run(undefined, callback, ...args);
  }
}

```

---

