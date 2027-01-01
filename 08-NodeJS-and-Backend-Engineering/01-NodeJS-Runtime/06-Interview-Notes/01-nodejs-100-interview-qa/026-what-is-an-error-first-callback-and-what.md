# What is an error-first callback, and what does the error object represent?

### 26. What is an error-first callback, and what does the error object represent?

An error-first callback places the error object in the first index position `(err, result)`. The error object is typically an instance of JavaScript's `Error` class, containing a stack trace, error code (e.g., `ENOENT` for missing files), and descriptive message.

```javascript
const fs = require('fs');

fs.readFile('nonexistent.txt', (err, data) => {
  if (err) {
    console.error('Code:', err.code); // e.g. 'ENOENT'
    console.error('Stack:', err.stack);
    return;
  }
  console.log(data);
});

```

---

