# What is a stream, and when is it useful for writing data or handling large files?

### 16. What is a stream, and when is it useful for writing data or handling large files?

Streams are Unix-pipe-like data structures that allow reading data from a source or writing data to a destination in small chunks, sequentially, without loading entire files into memory.

```javascript
const fs = require('fs');

// Reads 1GB file in ~64KB chunks and writes without exhausting RAM
const readStream = fs.createReadStream('large_source.csv');
const writeStream = fs.createWriteStream('destination.csv');

readStream.pipe(writeStream);

writeStream.on('finish', () => {
  console.log('Streaming copy complete');
});

```

---

