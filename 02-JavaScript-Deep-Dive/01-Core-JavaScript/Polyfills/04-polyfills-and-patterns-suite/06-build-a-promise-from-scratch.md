# Build a Promise from Scratch

### 6. **Build a Promise from Scratch**

```javascript
function MyPromise(executor) {
  this.status = 'pending';
  this.value = undefined;
  this.reason = undefined;
  this.callbacks = [];

  const resolve = (value) => {
    if (this.status === 'pending') {
      this.status = 'fulfilled';
      this.value = value;
      this.callbacks.forEach(callback => callback.onFulfilled(value));
    }
  };

  const reject = (reason) => {
    if (this.status === 'pending') {
      this.status = 'rejected';
      this.reason = reason;
      this.callbacks.forEach(callback => callback.onRejected(reason));
    }
  };

  executor(resolve, reject);
}

MyPromise.prototype.then = function(onFulfilled, onRejected) {
  if (this.status === 'fulfilled') {
    onFulfilled(this.value);
  } else if (this.status === 'rejected') {
    onRejected(this.reason);
  } else {
    this.callbacks.push({ onFulfilled, onRejected });
  }
};
```

---

