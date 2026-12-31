# Implement an AbortController Polyfill

### 296. Implement an AbortController Polyfill

Simulates the standard `AbortController` and `AbortSignal` pattern with event listener triggers.

```javascript
class MyAbortSignal {
  constructor() {
    this.aborted = false;
    this.reason = undefined;
    this.onabort = null;
    this.listeners = new Set();
  }

  addEventListener(type, listener) {
    if (type === 'abort') {
      this.listeners.add(listener);
    }
  }

  removeEventListener(type, listener) {
    if (type === 'abort') {
      this.listeners.delete(listener);
    }
  }

  _triggerAbort(reason) {
    if (this.aborted) return;
    this.aborted = true;
    this.reason = reason ?? new DOMException('This operation was aborted', 'AbortError');

    const event = new Event('abort');
    if (typeof this.onabort === 'function') {
      this.onabort(event);
    }
    for (const listener of this.listeners) {
      listener.call(this, event);
    }
  }
}

class MyAbortController {
  constructor() {
    this.signal = new MyAbortSignal();
  }

  abort(reason) {
    this.signal._triggerAbort(reason);
  }
}

```

---

