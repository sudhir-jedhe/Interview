# Queue Using Stacks

**13. Queue Using Stacks**

```javascript
class Queue {
  constructor() {
    this.in = [];
    this.out = [];
  }
  enqueue(el) {
    this.in.push(el);
  }
  _transfer() {
    if (!this.out.length) while (this.in.length) this.out.push(this.in.pop());
  }
  dequeue() {
    this._transfer();
    return this.out.pop();
  }
  peek() {
    this._transfer();
    return this.out[this.out.length - 1];
  }
  size() {
    return this.in.length + this.out.length;
  }
}
```

