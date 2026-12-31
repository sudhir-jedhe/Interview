# Create a Middleware System (Koa / Express Style)

### 52. Create a Middleware System (Koa / Express Style)

```javascript
class Middleware {
  constructor() {
    this.middlewares = [];
  }

  use(fn) {
    this.middlewares.push(fn);
  }

  start(req) {
    let index = 0;

    const next = (err) => {
      if (err) throw err;
      const middleware = this.middlewares[index++];
      if (middleware) {
        // If middleware expects (req, next)
        try {
          middleware(req, next);
        } catch (e) {
          next(e);
        }
      }
    };

    next();
  }
}

```

---

