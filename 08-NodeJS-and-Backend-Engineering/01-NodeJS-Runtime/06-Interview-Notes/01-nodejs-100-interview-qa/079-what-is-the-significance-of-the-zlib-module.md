# What is the significance of the zlib module?

### 79. What is the significance of the `zlib` module?

`zlib` provides bindings to Gzip, Deflate, and Brotli compression algorithms. It is used to compress outbound HTTP payloads to reduce bandwidth and speed up transfer times.

```javascript
const zlib = require('zlib');
const fs = require('fs');

// Compress file using streams
fs.createReadStream('data.json')
  .pipe(zlib.createGzip())
  .pipe(fs.createWriteStream('data.json.gz'));

```

---

