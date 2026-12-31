# Implement a Stack by Using Queue

### 108. Implement a Stack by Using Queue

Implements a standard LIFO stack using FIFO queue operations (`push`, `shift`, `length`).

```javascript
class Stack {
  constructor() {
    this.queue = [];
  }

  push(element) {
    this.queue.push(element);
    let rotations = this.queue.length - 1;
    while (rotations > 0) {
      this.queue.push(this.queue.shift());
      rotations--;
    }
  }

  pop() {
    return this.queue.shift();
  }

  peek() {
    return this.queue[0];
  }

  size() {
    return this.queue.length;
  }
}

```

---

