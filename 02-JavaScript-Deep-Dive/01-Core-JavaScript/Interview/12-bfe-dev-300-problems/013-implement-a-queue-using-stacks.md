# Implement a Queue using Stacks

### 13. Implement a Queue using Stacks

```javascript
class Queue {
  constructor() {
    this.inStack = new Stack();
    this.outStack = new Stack();
  }

  enqueue(element) {
    this.inStack.push(element);
  }

  _transfer() {
    if (this.outStack.size() === 0) {
      while (this.inStack.size() > 0) {
        this.outStack.push(this.inStack.pop());
      }
    }
  }

  dequeue() {
    this._transfer();
    return this.outStack.pop();
  }

  peek() {
    this._transfer();
    return this.outStack.peek();
  }

  size() {
    return this.inStack.size() + this.outStack.size();
  }
}

```

---

