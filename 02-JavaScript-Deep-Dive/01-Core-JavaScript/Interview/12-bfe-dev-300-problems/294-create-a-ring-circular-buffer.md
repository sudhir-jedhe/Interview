# Create a Ring / Circular Buffer

### 294. Create a Ring / Circular Buffer

Fixed-capacity FIFO buffer with constant-time push, shift, and lookups using modular pointer arithmetic.

```javascript
class CircularBuffer {
  constructor(capacity) {
    this.capacity = capacity;
    this.buffer = new Array(capacity);
    this.head = 0;
    this.tail = 0;
    this.size = 0;
  }

  push(value) {
    this.buffer[this.tail] = value;
    this.tail = (this.tail + 1) % this.capacity;

    if (this.size < this.capacity) {
      this.size++;
    } else {
      // Overwrite oldest item: advance head
      this.head = (this.head + 1) % this.capacity;
    }
  }

  shift() {
    if (this.size === 0) return undefined;

    const item = this.buffer[this.head];
    this.buffer[this.head] = undefined;
    this.head = (this.head + 1) % this.capacity;
    this.size--;

    return item;
  }

  peek() {
    return this.size === 0 ? undefined : this.buffer[this.head];
  }

  isFull() {
    return this.size === this.capacity;
  }

  isEmpty() {
    return this.size === 0;
  }
}

```

---

