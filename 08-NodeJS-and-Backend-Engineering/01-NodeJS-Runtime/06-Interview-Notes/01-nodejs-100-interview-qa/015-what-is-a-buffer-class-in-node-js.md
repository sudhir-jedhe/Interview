# What is a Buffer class in Node.js, and when would you use it for handling binary data?

### 15. What is a Buffer class in Node.js, and when would you use it for handling binary data?

JavaScript originally had no mechanism for manipulating raw binary memory. The `Buffer` class allocates fixed-size memory chunks outside the V8 heap to handle raw binary data (TCP streams, images, compressed files, encryption ciphers).

```javascript
// Allocate buffer of 16 bytes
const buf1 = Buffer.alloc(16);

// Create buffer from string
const buf2 = Buffer.from('Hello World', 'utf8');

console.log('Hex representation:', buf2.toString('hex'));
console.log('Base64 representation:', buf2.toString('base64'));

```

---

