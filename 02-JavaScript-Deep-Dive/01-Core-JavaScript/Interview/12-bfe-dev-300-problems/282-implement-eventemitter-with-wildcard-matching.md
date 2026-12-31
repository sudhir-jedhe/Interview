# Implement EventEmitter with Wildcard Matching ()

### 282. Implement `EventEmitter` with Wildcard Matching (`*`)

Extends event emission to support wildcard listener patterns (e.g., `user.*` or `*`).

```javascript
class WildcardEventEmitter {
  constructor() {
    this.listeners = new Map();
  }

  on(pattern, callback) {
    if (!this.listeners.has(pattern)) {
      this.listeners.set(pattern, new Set());
    }
    this.listeners.get(pattern).add(callback);

    return () => this.off(pattern, callback);
  }

  off(pattern, callback) {
    const set = this.listeners.get(pattern);
    if (set) {
      set.delete(callback);
      if (set.size === 0) this.listeners.delete(pattern);
    }
  }

  emit(eventName, ...args) {
    for (const [pattern, callbacks] of this.listeners.entries()) {
      if (this.#match(pattern, eventName)) {
        callbacks.forEach(cb => cb(...args));
      }
    }
  }

  #match(pattern, eventName) {
    if (pattern === '*' || pattern === eventName) return true;
    const regexPattern = '^' + pattern.replace(/\./g, '\\.').replace(/\*/g, '.*') + '$';
    return new RegExp(regexPattern).test(eventName);
  }
}

```

---

