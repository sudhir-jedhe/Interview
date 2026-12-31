# Stack Using Queues

**108. Stack Using Queues**

```javascript
class Stack {
  constructor() {
    this.q = [];
  }
  push(val) {
    this.q.push(val);
    for (let i = 0; i < this.q.length - 1; i++) this.q.push(this.q.shift());
  }
  pop() {
    return this.q.shift();
  }
  top() {
    return this.q[0];
  }
  size() {
    return this.q.length;
  }
}
```

