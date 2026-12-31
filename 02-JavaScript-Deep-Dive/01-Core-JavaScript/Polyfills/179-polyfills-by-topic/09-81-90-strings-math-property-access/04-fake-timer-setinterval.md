# Fake Timer (setInterval)

**84. Fake Timer (`setInterval`)**

```javascript
class FakeIntervalTimer {
  constructor() {
    this.now = 0;
    this.id = 1;
    this.intervals = [];
  }
  setInterval(fn, delay, ...args) {
    const item = { id: this.id++, fn, delay, args, next: this.now + delay };
    this.intervals.push(item);
    return item.id;
  }
  clearInterval(id) {
    this.intervals = this.intervals.filter((i) => i.id !== id);
  }
  tick() {
    this.intervals.sort((a, b) => a.next - b.next);
    while (this.intervals.length) {
      const top = this.intervals[0];
      this.now = top.next;
      top.fn(...top.args);
      top.next += top.delay;
      this.intervals.sort((a, b) => a.next - b.next);
    }
  }
}
```

