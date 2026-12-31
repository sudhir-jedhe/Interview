# Implement AsyncDisposableStack

### 266. Implement `AsyncDisposableStack`

Polyfills `AsyncDisposableStack` using `[Symbol.asyncDispose]` or `[Symbol.dispose]` to release asynchronous resources in LIFO order.

```javascript
const asyncDisposeSymbol = Symbol.asyncDispose || Symbol.for('Symbol.asyncDispose');
const syncDisposeSymbol = Symbol.dispose || Symbol.for('Symbol.dispose');

class MyAsyncDisposableStack {
  #disposed = false;
  #stack = [];

  get disposed() {
    return this.#disposed;
  }

  use(value) {
    if (this.#disposed) throw new ReferenceError('AsyncDisposableStack is already disposed');
    if (value !== null && value !== undefined) {
      const disposeMethod = value[asyncDisposeSymbol] || value[syncDisposeSymbol];
      if (typeof disposeMethod !== 'function') {
        throw new TypeError('Resource does not implement [Symbol.asyncDispose] or [Symbol.dispose]');
      }
      this.#stack.push(() => disposeMethod.call(value));
    }
    return value;
  }

  adopt(value, onDisposeAsync) {
    if (this.#disposed) throw new ReferenceError('AsyncDisposableStack is already disposed');
    if (typeof onDisposeAsync !== 'function') {
      throw new TypeError('onDisposeAsync must be a function');
    }
    this.#stack.push(() => onDisposeAsync(value));
    return value;
  }

  defer(onDisposeAsync) {
    if (this.#disposed) throw new ReferenceError('AsyncDisposableStack is already disposed');
    if (typeof onDisposeAsync !== 'function') {
      throw new TypeError('onDisposeAsync must be a function');
    }
    this.#stack.push(onDisposeAsync);
  }

  async disposeAsync() {
    if (this.#disposed) return;
    this.#disposed = true;

    const errors = [];
    while (this.#stack.length > 0) {
      const action = this.#stack.pop();
      try {
        await action();
      } catch (err) {
        errors.push(err);
      }
    }

    if (errors.length > 0) {
      throw new AggregateError(errors, 'Errors occurred during async disposal');
    }
  }

  [asyncDisposeSymbol]() {
    return this.disposeAsync();
  }
}

```

---

