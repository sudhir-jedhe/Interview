# Approach 2: Heap snapshots

### **Approach 2: Heap snapshots**

A heap snapshot identifies what objects are retained in memory.

Node.js:

```javascript
const v8 = require("node:v8");

const filename = v8.writeHeapSnapshot();

console.log("Heap snapshot:", filename);
```

Heap snapshots can temporarily increase memory usage and pause execution. Capture them carefully, preferably in a controlled replica or diagnostic environment.

