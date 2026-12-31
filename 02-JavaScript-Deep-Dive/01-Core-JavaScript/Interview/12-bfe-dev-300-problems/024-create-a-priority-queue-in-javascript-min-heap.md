# Create a Priority Queue in JavaScript (Min-Heap)

### 24. Create a Priority Queue in JavaScript (Min-Heap)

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

  add(element) {
    this.heap.push(element);
    this._siftUp(this.heap.length - 1);
  }

  poll() {
    if (this.size() === 0) return undefined;
    const top = this.heap[0];
    const bottom = this.heap.pop();
    if (this.size() > 0) {
      this.heap[0] = bottom;
      this._siftDown(0);
    }
    return top;
  }

  _siftUp(idx) {
    while (idx > 0) {
      const parentIdx = Math.floor((idx - 1) / 2);
      if (this.compare(this.heap[idx], this.heap[parentIdx]) < 0) {
        [this.heap[idx], this.heap[parentIdx]] = [this.heap[parentIdx], this.heap[idx]];
        idx = parentIdx;
      } else {
        break;
      }
    }
  }

  _siftDown(idx) {
    const len = this.heap.length;
    while (idx * 2 + 1 < len) {
      let left = idx * 2 + 1;
      let right = idx * 2 + 2;
      let target = left;

      if (right < len && this.compare(this.heap[right], this.heap[left]) < 0) {
        target = right;
      }

      if (this.compare(this.heap[target], this.heap[idx]) < 0) {
        [this.heap[idx], this.heap[target]] = [this.heap[target], this.heap[idx]];
        idx = target;
      } else {
        break;
      }
    }
  }
}

```

---

