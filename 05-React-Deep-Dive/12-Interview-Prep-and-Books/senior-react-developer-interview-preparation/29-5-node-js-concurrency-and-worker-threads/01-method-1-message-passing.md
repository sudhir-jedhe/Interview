# Method 1: Message Passing

### **Method 1: Message Passing**

Use `postMessage()` and `parentPort`.

This is the most common approach.

**main.js**

```javascript
const { Worker } = require("worker_threads");

const worker = new Worker("./worker.js");

worker.on("message", (data) => {
  console.log("Received:", data);
});

worker.postMessage({
  task: "calculate",
  value: 100,
});
```

**worker.js**

```javascript
const { parentPort } = require("worker_threads");

parentPort.on("message", (message) => {
  const result = message.value * 2;

  parentPort.postMessage(result);
});
```

