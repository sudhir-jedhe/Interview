# Create a Simple Store for DOM Elements

### 17. Create a Simple Store for DOM Elements

Using `WeakMap` or symbol-keyed properties prevents memory leaks when DOM nodes are detached.

```javascript
class NodeStore {
  constructor() {
    this.store = new WeakMap();
  }

  set(node, value) {
    this.store.set(node, value);
  }

  get(node) {
    return this.store.get(node);
  }

  has(node) {
    return this.store.has(node);
  }
}

```

---

