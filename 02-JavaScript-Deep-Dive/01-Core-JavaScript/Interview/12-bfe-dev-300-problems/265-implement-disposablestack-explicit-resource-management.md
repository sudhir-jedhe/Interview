# Implement DisposableStack (Explicit Resource Management)

### 265. Implement `DisposableStack` (Explicit Resource Management)

Polyfills `DisposableStack` using `[Symbol.dispose]` to release resources in LIFO order upon disposal.

```javascript
const disposeSymbol = Symbol.dispose || Symbol.for('Symbol.dispose');

class MyDisposableStack {
  #disposed = false;
  #stack = [];

  get disposed() {
    return this.#disposed;
  }

  use(value) {
    if (this.#disposed) throw new ReferenceError('DisposableStack is already disposed');
    if (value !== null && value !== undefined) {
      const disposeMethod = value[disposeSymbol];
      if (typeof disposeMethod !== 'function') {
        throw new TypeError('Resource does not implement [Symbol.dispose]');
      }
      this.#stack.push(() => disposeMethod.call(value));
    }
    return value;
  }

  adopt(value, onDispose) {
    if (this.#disposed) throw new ReferenceError('DisposableStack is already disposed');
    if (typeof onDispose !== 'function') {
      throw new TypeError('onDispose must be a function');
    }
    this.#stack.push(() => onDispose(value));
    return value;
  }

  defer(onDispose) {
    if (this.#disposed) throw new ReferenceError('DisposableStack is already disposed');
    if (typeof onDispose !== 'function') {
      throw new TypeError('onDispose must be a function');
    }
    this.#stack.push(onDispose);
  }

  dispose() {
    if (this.#disposed) return;
    this.#disposed = true;

    const errors = [];
    while (this.#stack.length > 0) {
      const action = this.#stack.pop();
      try {
        action();
      } catch (err) {
        errors.push(err);
      }
    }

    if (errors.length > 0) {
      throw new AggregateError(errors, 'Errors occurred during disposal');
    }
  }

  [disposeSymbol]() {
    this.dispose();
  }
}

```

---

