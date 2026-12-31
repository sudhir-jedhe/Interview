# **Part 3: Buffers, Streams and Async/Await**

## **8. What are Node.js Buffers?**

<details><summary>Show Answer</summary>


A Buffer is a Node.js object used to handle raw binary data.

JavaScript strings represent text, but many operations involve binary data, such as:

- Images.
- PDFs.
- Videos.
- Audio files.
- Network packets.
- File uploads.

Node.js uses Buffers to work with this binary data.


</details>

### **Example 1: Create a Buffer**

```javascript
const buffer = Buffer.from("Hello Node.js");

console.log(buffer);
console.log(buffer.toString());
```

Output:

```plaintext
<Buffer 48 65 6c 6c 6f 20 4e 6f 64 65 2e 6a 73>
Hello Node.js
```

Each hexadecimal value represents a byte.

### **Example 2: Create a Buffer with a specific size**

```javascript
const buffer = Buffer.alloc(10);

console.log(buffer);
```

This creates a 10-byte Buffer initialized with zeros.

### **Example 3: Convert Buffer into a string**

```javascript
const buffer = Buffer.from("Banking Application");

const result = buffer.toString("utf8");

console.log(result);
```

### **Example 4: Read an image as a Buffer**

```javascript
const fs = require("node:fs");

const imageBuffer = fs.readFileSync("profile.png");

console.log(imageBuffer);
console.log(imageBuffer.length);
```

The image is loaded into memory as binary data.

### **Example 5: Modify Buffer data**

```javascript
const buffer = Buffer.from("Hello");

buffer[0] = 74;

console.log(buffer.toString());
```

Output:

```plaintext
Jello
```

### **Important Buffer methods**

| Method                 | Purpose                        |
| ---------------------- | ------------------------------ |
| `Buffer.from()`        | Creates a Buffer from data     |
| `Buffer.alloc()`       | Creates a zero-filled Buffer   |
| `Buffer.allocUnsafe()` | Allocates uninitialized memory |
| `Buffer.concat()`      | Combines multiple Buffers      |
| `buffer.toString()`    | Converts Buffer to text        |
| `buffer.length`        | Returns byte length            |

### **Real-world example: File upload**

When a user uploads a PDF, Node.js can receive its binary contents through a request stream and process the data as Buffers.

For large files, we should avoid loading the entire file into memory unnecessarily.

### **Senior-level follow-up: What is the difference between Buffer and String?**

| Buffer                                 | String                                      |
| -------------------------------------- | ------------------------------------------- |
| Represents binary data                 | Represents text                             |
| Measured in bytes                      | Measured in UTF-16 code units in JavaScript |
| Mutable byte contents                  | Immutable                                   |
| Useful for file and network operations | Useful for text processing                  |

**Important:** `Buffer.allocUnsafe()` should be used carefully because its memory is not initialized. Never expose its contents before fully writing the required data.

## **9. What are Node.js Streams?**

<details><summary>Show Answer</summary>


Streams are used to process data in chunks rather than loading the entire data into memory at once.

They are especially useful for:

- Large file processing.
- File uploads and downloads.
- Video streaming.
- Network communication.
- Data transformation.
- Processing large CSV files.


</details>

### **Without streams**

Suppose we need to read a 2 GB file.

```javascript
const fs = require("node:fs");

fs.readFile("large-file.txt", (error, data) => {
  if (error) {
    console.error(error);
    return;
  }

  console.log(data.length);
});
```

This loads the entire file into memory.

For a large file, that can cause high memory consumption.

### **With streams**

```javascript
const fs = require("node:fs");

const readStream = fs.createReadStream(
  "large-file.txt"
);

readStream.on("data", (chunk) => {
  console.log("Received chunk:", chunk.length);
});

readStream.on("end", () => {
  console.log("File reading completed");
});

readStream.on("error", (error) => {
  console.error(error);
});
```

The file is read incrementally.

### **Four types of streams**

**1. Readable Stream**

Used to read data.

```javascript
const readStream = fs.createReadStream("input.txt");
```

**2. Writable Stream**

Used to write data.

```javascript
const writeStream = fs.createWriteStream("output.txt");
```

**3. Duplex Stream**

Supports both reading and writing.

```javascript
const { Duplex } = require("node:stream");
```

**4. Transform Stream**

A duplex stream that transforms data while passing it through.

```javascript
const { Transform } = require("node:stream");
```

### **Example: Copy a large file using streams**

```javascript
const fs = require("node:fs");

const readStream = fs.createReadStream("input.txt");

const writeStream = fs.createWriteStream("output.txt");

readStream.pipe(writeStream);

writeStream.on("finish", () => {
  console.log("File copied successfully");
});
```

### **Example: Transform stream**

Suppose we want to convert incoming text to uppercase.

```javascript
const {
  Transform
} = require("node:stream");

const upperCaseTransform = new Transform({
  transform(chunk, encoding, callback) {
    const result = chunk
      .toString()
      .toUpperCase();

    callback(null, result);
  }
});
```

Use it:

```javascript
const fs = require("node:fs");

fs.createReadStream("input.txt")
  .pipe(upperCaseTransform)
  .pipe(fs.createWriteStream("output.txt"));
```

### **Better production approach: **`pipeline()`

For production stream pipelines, Node.js provides `pipeline()` to coordinate errors and cleanup.

```javascript
const fs = require("node:fs");
const { pipeline } = require("node:stream");

pipeline(
  fs.createReadStream("input.txt"),
  upperCaseTransform,
  fs.createWriteStream("output.txt"),
  (error) => {
    if (error) {
      console.error("Pipeline failed:", error);
      return;
    }

    console.log("Processing completed");
  }
);
```

### **What is Backpressure?**

Backpressure happens when the writable destination cannot process data as quickly as the readable source produces it.

For example:

- Readable stream produces 100 MB/s.
- Writable stream can process only 20 MB/s.

Without backpressure management, buffered data can grow and consume excessive memory.

Node.js streams help manage backpressure.

Example:

```javascript
const canContinue = writeStream.write(chunk);

if (!canContinue) {
  readStream.pause();

  writeStream.once("drain", () => {
    readStream.resume();
  });
}
```

When `write()` returns `false`, the chunk has already been accepted into the writable buffer. The producer should wait for `drain` before writing more.

### **Buffer vs Stream**

| Buffer                            | Stream                                       |
| --------------------------------- | -------------------------------------------- |
| Holds binary data in memory       | Processes data incrementally                 |
| Can hold an entire file           | Can process large files in chunks            |
| Useful for smaller data           | Useful for large or continuous data          |
| Memory usage grows with data size | Can keep memory bounded through backpressure |

### **Real-world banking scenario**

Suppose a customer downloads a statement containing millions of transactions.

Instead of retrieving and building the entire file in memory, we can generate the report incrementally and stream it to the response.

**Senior-level interview answer:** Streams allow us to process data incrementally instead of loading everything into memory. I use readable, writable, duplex and transform streams depending on the requirement. For production processing, I prefer `pipeline()` because it handles errors and stream cleanup, and I consider backpressure to prevent unbounded memory growth.

## **10. How can we use async/await in Node.js?**

<details><summary>Show Answer</summary>


`async/await` is a modern JavaScript syntax for handling asynchronous operations using Promises.

It makes asynchronous code easier to read and maintain.


</details>

### **What is an async function?**

An `async` function always returns a Promise.

```javascript
async function getUser() {
  return {
    id: 1,
    name: "John"
  };
}

getUser().then((user) => {
  console.log(user);
});
```

Although we return a normal object, JavaScript wraps the result in a fulfilled Promise.

### **What is await?**

`await` pauses the execution of the current async function until the awaited Promise settles.

It does not block the main JavaScript thread.

### **Example: Read a file using async/await**

```javascript
const fs = require("node:fs/promises");

async function readFile() {
  try {
    const data = await fs.readFile(
      "users.txt",
      "utf8"
    );

    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

readFile();
```

### **Example: API call using async/await**

```javascript
async function getUserDetails(userId) {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${userId}`
    );

    if (!response.ok) {
      throw new Error(
        `HTTP error: ${response.status}`
      );
    }

    const user = await response.json();

    return user;
  } catch (error) {
    console.error("API failed:", error);
    throw error;
  }
}
```

### **Sequential execution**

Use sequential execution when the next operation depends on the previous result.

```javascript
async function getUserOrders(userId) {
  const user = await getUser(userId);

  const orders = await getOrders(user.id);

  return orders;
}
```

### **Parallel execution**

If operations are independent, use `Promise.all()`.

```javascript
async function getDashboard(userId) {
  const [
    profile,
    accounts,
    transactions
  ] = await Promise.all([
    getProfile(userId),
    getAccounts(userId),
    getTransactions(userId)
  ]);

  return {
    profile,
    accounts,
    transactions
  };
}
```

### **Error handling**

Use `try/catch` to handle rejected Promises.

```javascript
async function createUser(userData) {
  try {
    const user = await User.create(userData);

    return user;
  } catch (error) {
    throw new Error("Unable to create user", {
      cause: error
    });
  }
}
```

### **Important senior-level mistakes**

**Mistake 1: Forgetting **`await`

```javascript
async function getData() {
  const result = fetchData();

  console.log(result);
}
```

Here, `result` is a Promise, not the resolved data.

Correct:

```javascript
async function getData() {
  const result = await fetchData();

  console.log(result);
}
```

**Mistake 2: Using sequential await unnecessarily**

Avoid:

```javascript
const user = await getUser();
const orders = await getOrders();
const products = await getProducts();
```

If these operations are independent, execute them concurrently.

**Mistake 3: Forgetting to handle Promise rejection**

```javascript
async function main() {
  await someOperation();
}

main();
```

If the Promise rejects, the failure may become an unhandled rejection.

Use:

```javascript
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
```

**Interview answer:** I use async/await for readable asynchronous code, `try/catch` for error handling and `Promise.all()` when independent operations can run concurrently. I also consider timeouts, cancellation and resource limits in production applications.

