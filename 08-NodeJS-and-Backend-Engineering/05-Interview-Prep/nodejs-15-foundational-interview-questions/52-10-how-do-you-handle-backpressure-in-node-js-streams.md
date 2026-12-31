# **10. How do you handle backpressure in Node.js streams?**

### **Definition**

Backpressure occurs when data is produced faster than it can be consumed.

For example, a file-reading stream produces data quickly, but the destination network connection is slow.

Without backpressure, buffered data can grow and consume excessive memory.

### **Real-world scenario**

Suppose a Node.js application uploads a large file to cloud storage.

- Readable stream produces 10 MB/sec.
- Writable destination processes 2 MB/sec.

The producer must slow down to match the consumer.

### **Architecture**

**Readable Stream**

Fast data producer

**Internal Buffer**

Temporarily stores chunks

**Writable Stream**

Slow data consumer

### **1. Using pipe()**

```javascript
const fs = require("node:fs");

const readable = fs.createReadStream("large.txt");

const writable = fs.createWriteStream("output.txt");

readable.pipe(writable);
```

`pipe()` manages flow control and backpressure automatically between compatible streams.

### **2. Manual backpressure handling**

The `write()` method returns a boolean.

- `true`: The writable stream can accept more data.
- `false`: Its internal buffer has reached its high-water threshold; wait for `drain` before writing more.

```javascript
const fs = require("node:fs");

const readable = fs.createReadStream("large.txt");

const writable = fs.createWriteStream("output.txt");

readable.on("data", (chunk) => {
  const canContinue = writable.write(chunk);

  if (!canContinue) {
    readable.pause();
  }
});

writable.on("drain", () => {
  readable.resume();
});

readable.on("end", () => {
  writable.end();
});
```

For production pipelines, prefer `pipe()` or `stream.pipeline()` because they also help handle stream errors and cleanup.

```javascript
const fs = require("node:fs");
const { pipeline } = require("node:stream/promises");

async function copyFile() {
  await pipeline(
    fs.createReadStream("large.txt"),
    fs.createWriteStream("output.txt")
  );
}

copyFile().catch(console.error);
```

### **Interview answer**

Backpressure occurs when a readable stream produces data faster than a writable stream can consume it.

Node.js manages backpressure automatically when we use pipe or pipeline. When manually writing data, if writable.write returns false, I pause the readable stream and resume it after the writable stream emits the drain event.

This prevents unbounded buffering and reduces memory consumption when processing large files or network streams.

