# Implement Promisify (promisify())

### 159. Implement Promisify (`promisify()`)

Converts a Node.js-style error-first callback function into a function that returns a Promise.

```javascript
function promisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn.call(this, ...args, (err, data) => {
        if (err) {
          return reject(err);
        }
        resolve(data);
      });
    });
  };
}

```

---

