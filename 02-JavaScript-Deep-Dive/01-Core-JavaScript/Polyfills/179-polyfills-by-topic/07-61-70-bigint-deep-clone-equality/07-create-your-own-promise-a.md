# Create Your Own Promise (A+)

**67. Create Your Own `Promise` (A+)**

```javascript
class MyPromise {
  constructor(executor) {
    this.state = "pending";
    this.value = undefined;
    this.handlers = [];
    const resolve = (val) => {
      if (this.state !== "pending") return;
      if (val instanceof MyPromise) return val.then(resolve, reject);
      this.state = "fulfilled";
      this.value = val;
      this.handlers.forEach((h) => h());
    };
    const reject = (err) => {
      if (this.state !== "pending") return;
      this.state = "rejected";
      this.value = err;
      this.handlers.forEach((h) => h());
    };
    try {
      executor(resolve, reject);
    } catch (e) {
      reject(e);
    }
  }
  then(onF, onR) {
    return new MyPromise((res, rej) => {
      const handle = () => {
        queueMicrotask(() => {
          const fn = this.state === "fulfilled" ? onF : onR;
          if (typeof fn !== "function")
            return (this.state === "fulfilled" ? res : rej)(this.value);
          try {
            res(fn(this.value));
          } catch (e) {
            rej(e);
          }
        });
      };
      this.state === "pending" ? this.handlers.push(handle) : handle();
    });
  }
}
```

