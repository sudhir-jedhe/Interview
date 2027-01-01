# Explain the difference between synchronous and asynchronous file system operations

### 14. Explain the difference between synchronous and asynchronous file system operations

Synchronous file operations (e.g., `fs.readFileSync`) pause the Node.js process until disk I/O completes. Asynchronous methods (e.g., `fs.readFile` or `fs/promises`) dispatch the task to libuv's thread pool, allowing the event loop to continue serving other network connections and executing code.

```javascript
const fs = require('fs');

// Synchronous - blocks entire process
const config = fs.readFileSync('config.json');

// Asynchronous - non-blocking
fs.readFile('config.json', (err, data) => {
  if (err) return console.error(err);
  console.log('Config loaded');
});

```

---

