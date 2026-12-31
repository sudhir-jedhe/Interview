# **2. What is a Buffer in Node.js?**

### **Definition**

A Buffer is a Node.js object used to handle raw binary data directly in memory.

JavaScript strings represent text, whereas buffers represent sequences of bytes.

Buffers are useful for:

- File processing.
- TCP communication.
- Image and video processing.
- Encryption.
- Encoding conversion.

### **Example**

```javascript
const buffer = Buffer.from("Hello World");

console.log(buffer);
console.log(buffer.toString());
console.log(buffer.length);
```

Conceptual byte representation:

**String: Hello**

**H**

**e**

**l**

**l**

**o**

UTF-8 byte values: 72, 101, 108, 108, 111

### **Buffer methods**

```javascript
// Create from text
const buffer1 = Buffer.from("Hello");

// Allocate a buffer
const buffer2 = Buffer.alloc(10);

// Convert buffer to string
console.log(buffer1.toString());

// Check size in bytes
console.log(buffer1.length);

// Concatenate buffers
const combined = Buffer.concat([
  buffer1,
  Buffer.from(" World")
]);

console.log(combined.toString());
```

### **Buffer.alloc() vs Buffer.allocUnsafe()**

| Method                     | Behavior                                            |
| -------------------------- | --------------------------------------------------- |
| `Buffer.alloc(size)`       | Creates a zero-filled buffer.                       |
| `Buffer.allocUnsafe(size)` | Allocates without initializing the memory contents. |

`allocUnsafe()` can be faster, but the buffer may contain old memory data until overwritten. Never expose its contents before fully initializing it.

### **Real-world scenario**

When a Node.js application receives an image from an API, the image data can be represented as a Buffer before being processed or uploaded.

### **Interview answer**

A Buffer is used to handle binary data in Node.js. It represents a sequence of bytes and is useful when working with files, network streams, images, encryption and other binary formats.

For example, Buffer.from creates a buffer from a string, Buffer.alloc creates a zero-filled buffer, and toString converts buffer data back into text.

Buffers are particularly important when working with streams because streams often process data as buffers or other byte-oriented chunks.

