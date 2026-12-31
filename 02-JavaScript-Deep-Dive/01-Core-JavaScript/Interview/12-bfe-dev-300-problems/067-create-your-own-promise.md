# Create Your Own Promise

### 67. Create Your Own `Promise`

```javascript
class MyPromise {
  constructor(executor) {
    this.state = 'pending'; // 'pending' | 'fulfilled' | 'rejected'
    this.value = undefined;
    this.handlers = [];

    const resolve = (value) => {
      if (this.state !== 'pending') return;

      if (value instanceof MyPromise) {
        return value.then(resolve, reject);
      }

      this.state = 'fulfilled';
      this.value = value;
      this._runHandlers();
    };

    const reject = (reason) => {
      if (this.state !== 'pending') return;
      this.state = 'rejected';
      this.value = reason;
      this._runHandlers();
    };

    try {
      executor(resolve, reject);
    } catch (err) {
      reject(err);
    }
  }

  _runHandlers() {
    if (this.state === 'pending') return;

    queueMicrotask(() => {
      this.handlers.forEach(({ onFulfilled, onRejected, resolve, reject }) => {
        try {
          if (this.state === 'fulfilled') {
            if (typeof onFulfilled === 'function') {
              resolve(onFulfilled(this.value));
            } else {
              resolve(this.value);
            }
          } else {
            if (typeof onRejected === 'function') {
              resolve(onRejected(this.value));
            } else {
              reject(this.value);
            }
          }
        } catch (err) {
          reject(err);
        }
      });
      this.handlers = [];
    });
  }

  then(onFulfilled, onRejected) {
    return new MyPromise((resolve, reject) => {
      this.handlers.push({ onFulfilled, onRejected, resolve, reject });
      this._runHandlers();
    });
  }

  catch(onRejected) {
    return this.then(null, onRejected);
  }

  static resolve(value) {
    return value instanceof MyPromise ? value : new MyPromise(res => res(value));
  }

  static reject(reason) {
    return new MyPromise((_, rej) => rej(reason));
  }
}

```

---

