# What's the difference between blocking and non-blocking code execution?

### 5. What's the difference between blocking and non-blocking code execution?

* **Blocking (Synchronous):** The main JavaScript execution thread halts until the operation finishes. No other code, timer, or network request can execute during this time.
* **Non-blocking (Asynchronous):** The operation is initiated, and execution returns immediately to the call stack while the operation runs in the background.

```javascript
const fs = require('fs');

// BLOCKING: Freezes the entire thread until the file is fully read
const syncData = fs.readFileSync('large_file.txt', 'utf8');
console.log('Read finished synchronously');

// NON-BLOCKING: Returns immediately; callback triggered upon completion
fs.readFile('large_file.txt', 'utf8', (err, asyncData) => {
  if (err) throw err;
  console.log('Read finished asynchronously');
});
console.log('Executing while read runs in background');

```

---

