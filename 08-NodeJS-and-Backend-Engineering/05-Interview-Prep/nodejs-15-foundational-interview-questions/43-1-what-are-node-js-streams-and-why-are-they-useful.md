# **1. What are Node.js Streams and why are they useful?**

### **Definition**

Streams allow Node.js to read or write data in small chunks instead of loading the entire data into memory.

They are especially useful when working with:

- Large files.
- Video and audio.
- Network communication.
- HTTP requests and responses.
- Data processing pipelines.

### **Why do we need streams?**

Imagine downloading a 2 GB file.

**Without streams:**

```javascript
const fs = require("fs");

const data = fs.readFileSync("large-file.zip");

console.log(data);
```

The entire file is loaded into memory.

This can cause high memory consumption, especially when multiple users download large files simultaneously.

**With streams:**

```javascript
const fs = require("fs");

const readStream = fs.createReadStream(
  "large-file.zip"
);

const writeStream = fs.createWriteStream(
  "copy.zip"
);

readStream.pipe(writeStream);
```

Node.js reads and writes data in chunks.

### **Four types of streams**

| Stream    | Purpose                    | Example                  |
| --------- | -------------------------- | ------------------------ |
| Readable  | Reads data                 | `fs.createReadStream()`  |
| Writable  | Writes data                | `fs.createWriteStream()` |
| Duplex    | Reads and writes           | TCP socket               |
| Transform | Reads, modifies and writes | Compression stream       |

**Readable Stream**

**Transform Stream**

Compress / Encrypt / Modify

**Writable Stream**

### **Real-world scenario: File upload**

Suppose customers upload large insurance documents.

Instead of reading the complete file into memory, Node.js can stream the incoming data to cloud storage.

### **Interview answer**

Streams allow Node.js to process data in chunks rather than loading the entire data into memory.

There are four types: Readable, Writable, Duplex and Transform. For example, I use createReadStream and createWriteStream when processing large files.

Streams improve memory efficiency and are useful for file uploads, downloads, network communication and large data processing. They also support backpressure, which prevents a fast producer from overwhelming a slower consumer.

