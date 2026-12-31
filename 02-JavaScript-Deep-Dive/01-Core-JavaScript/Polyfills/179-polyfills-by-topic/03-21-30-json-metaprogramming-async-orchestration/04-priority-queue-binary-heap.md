# Priority Queue (Binary Heap)

**24. Priority Queue (Binary Heap)**

```javascript
class PriorityQueue {
  constructor(compare = (a, b) => a - b) {
    this.heap = [];
    this.compare = compare;
  }
  size() {
    return this.heap.length;
  }
  peek() {
    return this.heap[0];
  }
  add(val) {
    this.heap.push(val);
    let i = this.heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.compare(this.heap[i], this.heap[p]) < 0) {
        [this.heap[i], this.heap[p]] = [this.heap[p], this.heap[i]];
        i = p;
      } else break;
    }
  }
  poll() {
    if (!this.heap.length) return null;
    const top = this.heap[0];
    const last = this.heap.pop();
    if (this.heap.length) {
      this.heap[0] = last;
      let i = 0;
      while ((i << 1) + 1 < this.heap.length) {
        let l = (i << 1) + 1,
          r = l + 1,
          best = l;
        if (
          r < this.heap.length &&
          this.compare(this.heap[r], this.heap[l]) < 0
        )
          best = r;
        if (this.compare(this.heap[best], this.heap[i]) < 0) {
          [this.heap[i], this.heap[best]] = [this.heap[best], this.heap[i]];
          i = best;
        } else break;
      }
    }
    return top;
  }
}
```

