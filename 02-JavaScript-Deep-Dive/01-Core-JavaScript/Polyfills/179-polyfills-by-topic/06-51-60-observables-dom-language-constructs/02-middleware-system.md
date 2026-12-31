# Middleware System

**52. Middleware System**

```javascript
class Middleware {
  constructor() {
    this.fns = [];
    this.errFns = [];
  }
  use(fn) {
    (fn.length === 3 ? this.errFns : this.fns).push(fn);
  }
  start(req) {
    let idx = 0,
      errIdx = 0;
    const next = (err) => {
      const fn = err ? this.errFns[errIdx++] : this.fns[idx++];
      if (fn) {
        try {
          err ? fn(err, req, next) : fn(req, next);
        } catch (e) {
          next(e);
        }
      }
    };
    next();
  }
}
```

