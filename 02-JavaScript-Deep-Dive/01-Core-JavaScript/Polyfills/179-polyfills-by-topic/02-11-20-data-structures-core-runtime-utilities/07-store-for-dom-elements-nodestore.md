# Store for DOM Elements (NodeStore)

**17. Store for DOM Elements (`NodeStore`)**

```javascript
class NodeStore {
  constructor() {
    this.nodes = [];
    this.values = [];
  }
  set(node, val) {
    const idx = this.nodes.indexOf(node);
    if (idx !== -1) this.values[idx] = val;
    else {
      this.nodes.push(node);
      this.values.push(val);
    }
  }
  get(node) {
    const idx = this.nodes.indexOf(node);
    return idx !== -1 ? this.values[idx] : undefined;
  }
  has(node) {
    return this.nodes.indexOf(node) !== -1;
  }
}
```

