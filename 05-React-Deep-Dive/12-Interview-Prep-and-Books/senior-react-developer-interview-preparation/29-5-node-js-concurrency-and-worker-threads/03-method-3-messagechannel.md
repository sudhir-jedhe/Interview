# Method 3: MessageChannel

### **Method 3: MessageChannel**

A `MessageChannel` provides two communication ports.

```javascript
const { MessageChannel } = require("worker_threads");

const { port1, port2 } = new MessageChannel();

port1.on("message", (message) => {
  console.log("Received:", message);
});

port2.postMessage("Hello from another port");
```

Ports can also be transferred to workers, enabling direct communication between them.

### **Comparison**

| Method              | Use case                                     |
| ------------------- | -------------------------------------------- |
| `postMessage()`     | Passing messages and data                    |
| `SharedArrayBuffer` | Shared memory                                |
| `Atomics`           | Synchronizing shared-memory access           |
| `MessageChannel`    | Direct communication between worker contexts |

