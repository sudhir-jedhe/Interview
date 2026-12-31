# **JavaScript Concurrency and Web Workers**

JavaScript is commonly described as single-threaded, but modern JavaScript environments support concurrency through **Web Workers, SharedArrayBuffer, Atomics, browser APIs, and asynchronous scheduling**.

For senior React developers, understanding concurrency is important when working with:

- Large data processing and filtering.
- Excel and CSV imports.
- Complex financial calculations.
- Image processing.
- Large JSON parsing.
- Real-time dashboards.
- Background data synchronization.
- CPU-intensive algorithms.

The key principle is:

**Keep the main thread responsive by moving suitable CPU-intensive work to a Worker thread.**

## **1. Single-Threaded JavaScript vs Concurrency**

JavaScript running on the browser's main thread normally executes one piece of JavaScript at a time on its call stack.

However, the browser can perform other operations concurrently, and JavaScript can run in separate Worker threads.

### **Single-threaded execution**

```js
console.log("Start");

function calculate() {
  let total = 0;

  for (let i = 0; i < 1000000000; i++) {
    total += i;
  }

  return total;
}

console.log(calculate());

console.log("End");
```

The calculation blocks the main thread until it finishes.

During this time:

- Buttons may not respond.
- Animations may freeze.
- Scrolling may become unresponsive.
- React cannot perform normal main-thread rendering work.

### **Concurrent execution using a Worker**

[Boosting React App Performance with Web Workers and Offloading Tasks | by Abhishek Pragada | Medium](https://images.openai.com/static-rsc-4/2aS-hKKZscvcFxVLFZbfysZrLtVwvSGBXPJmSqWRDV_txPdjRVuSxZVVatVXSW_F8yk_3oKQT_FH7mmfFf6wCC0E5OnB0jTyz3dD_Gq8XOwu8MC3NGwtpRqI6G23vrx0nNNosfn_mRLxE_5-lC1-gxCtuu0mbdpESVEnuSWrHSs?purpose=inline)

[medium.com](https://medium.com/%40abhi.venkata54/boosting-react-app-performance-with-web-workers-and-offloading-tasks-c45de476b707?utm_source=chatgpt.com)

```text
              Browser
                 |
       +---------+---------+
       |                   |
       v                   v
 Main Thread           Worker Thread
       |                   |
 React UI              Heavy Calculation
       |                   |
 User Events           Background Work
       |                   |
       +---- postMessage --+
       |
       +---- Receives Result
       |
       v
 React UI Updates
```

The main thread and Worker thread can execute JavaScript independently.

They communicate using messaging APIs such as `postMessage()`.

## **2. Main Thread vs Worker Thread**

### **Main Thread**

The browser's main thread is responsible for important UI-related work, including:

- JavaScript execution for the page.
- DOM manipulation.
- User event handling.
- React rendering and commit work.
- Coordinating browser rendering.

### **Worker Thread**

A Web Worker executes JavaScript independently from the page's main thread.

It is useful for:

- Large calculations.
- Data transformation.
- Sorting and filtering large datasets.
- Parsing large files.
- Computational algorithms.

### **Comparison**

| Feature                   | Main Thread                         | Web Worker                                         |
| ------------------------- | ----------------------------------- | -------------------------------------------------- |
| JavaScript execution      | Yes                                 | Yes                                                |
| DOM access                | Yes                                 | No direct DOM access                               |
| React component rendering | Yes                                 | No                                                 |
| Heavy calculations        | Can block UI                        | Can run independently                              |
| Communication             | Direct local calls                  | Messaging                                          |
| Global scope              | `window`                            | `DedicatedWorkerGlobalScope` for dedicated workers |
| `document` access         | Yes                                 | No                                                 |
| `postMessage()`           | Yes                                 | Yes                                                |
| `fetch()`                 | Yes                                 | Yes                                                |
| `localStorage`            | Available in normal window contexts | Not directly available                             |

**Important:** A Worker is not a separate browser tab. It is a separate execution context with its own global scope and JavaScript execution environment.

## **3. What is a Web Worker?**

A Web Worker allows JavaScript code to execute in a background thread without blocking the page's main thread.

The main thread creates the Worker and communicates with it through messages.

There are different Worker types:

| Type             | Description                                                                                             |
| ---------------- | ------------------------------------------------------------------------------------------------------- |
| Dedicated Worker | Used by one owning context                                                                              |
| Shared Worker    | Can be shared by multiple same-origin browsing contexts, subject to browser support and lifecycle rules |
| Service Worker   | Handles events such as fetch and push, and supports offline functionality and caching                   |

For CPU-intensive calculations in React, a **Dedicated Worker** is generally the simplest option.

[javascript - What is shared worker? Different between worker vs shared worker? - Stack Overflow](https://images.openai.com/static-rsc-4/c_WAfXXw85w_iz7QpttzktR1RzjZzqFtaqdzRKXo7GGoQ9I6nhw5hMFI76cU_hUYugAQRnlP-90GD0m6HOxhK2h7_JZ880G-nxyURlI32UvskbSOo6sWiv1JWQ113pzx9pd4Bh3ynPxDp62m0oUEwZft4-Lm3JfN_6_8Lrcq42Y?purpose=inline)

[stackoverflow.com](https://stackoverflow.com/questions/42852213/what-is-shared-worker-different-between-worker-vs-shared-worker?utm_source=chatgpt.com)

## **4. Creating a Web Worker**

Let's create a practical example.

**Scenario:** A React application needs to calculate the sum of a large number of values.

### **Step 1: Create the Worker file**

File: `calculation.worker.js`

```js
self.onmessage = function (event) {
  const { number } = event.data;

  let total = 0;

  for (let i = 1; i <= number; i++) {
    total += i;
  }

  self.postMessage({
    result: total
  });
};
```

Explanation:

- `self` represents the Worker global scope.
- `onmessage` receives messages from the main thread.
- `event.data` contains the received data.
- `postMessage()` sends the result back.

### **Step 2: Create the Worker in the main thread**

File: `main.js`

```js
const worker = new Worker(
  new URL("./calculation.worker.js", import.meta.url),
  { type: "module" }
);

worker.onmessage = function (event) {
  console.log("Calculation result:", event.data.result);
};

worker.postMessage({
  number: 100000000
});
```

The main thread sends the input to the Worker and continues processing other work.

### **Step 3: Terminate the Worker**

```text
worker.terminate();
```

This immediately terminates the Worker. It does not wait for the Worker to finish its current operation.

Alternatively, from inside the Worker:

```text
self.close();
```

This closes the Worker execution context.

**Important:** The `new URL(..., import.meta.url)` pattern is commonly supported by modern bundlers such as Vite and Webpack. The exact setup depends on your build configuration.

## **5. **`postMessage()`** in Web Workers**

`postMessage()` is the communication mechanism between the main thread and a Worker.

The main thread sends data to the Worker, and the Worker sends a response back.

### **Main thread**

```js
const worker = new Worker(
  new URL("./calculation.worker.js", import.meta.url),
  { type: "module" }
);

worker.postMessage({
  type: "CALCULATE",
  payload: {
    number: 1000000
  }
});

worker.onmessage = event => {
  console.log("Worker response:", event.data);
};
```

### **Worker thread**

```js
self.onmessage = event => {
  const { type, payload } = event.data;

  if (type === "CALCULATE") {
    let total = 0;

    for (let i = 1; i <= payload.number; i++) {
      total += i;
    }

    self.postMessage({
      type: "CALCULATION_COMPLETED",
      result: total
    });
  }
};
```

### **Communication flow**

**Main Thread**

worker.postMessage()

Message sent

**Worker Thread**

Receives data and calculates result

Worker sends response

**Main Thread**

worker.onmessage receives result

### **Important Worker events**

| Event/API        | Purpose                                |
| ---------------- | -------------------------------------- |
| `onmessage`      | Receives messages                      |
| `postMessage()`  | Sends messages                         |
| `onerror`        | Handles Worker errors                  |
| `onmessageerror` | Handles message deserialization errors |
| `terminate()`    | Immediately terminates a Worker        |
| `close()`        | Closes the Worker from inside itself   |

### **Handling errors**

```js
const worker = new Worker(
  new URL("./calculation.worker.js", import.meta.url),
  { type: "module" }
);

worker.onmessage = event => {
  console.log(event.data);
};

worker.onerror = event => {
  console.error("Worker error:", event.message);
};

worker.onmessageerror = event => {
  console.error("Message deserialization failed:", event);
};
```

**Senior-level point:** `postMessage()` does not make the receiving operation instantaneous. Messages are delivered asynchronously, and the receiving Worker processes them when its execution context can handle them.

## **6. Structured Cloning Algorithm**

When sending objects through `postMessage()`, JavaScript uses the **Structured Clone Algorithm** to copy supported data.

This allows complex values to be transferred between execution contexts without sharing ordinary object references.

### **Example**

```js
const employee = {
  name: "John",
  skills: ["React", "JavaScript"],
  joiningDate: new Date()
};

worker.postMessage(employee);
```

The Worker receives a structured clone of the supported data.

The received object is not the same object reference as the original.

```js
const original = {
  name: "John"
};

const cloned = structuredClone(original);

console.log(original === cloned); // false
```

### **Supported data types**

Structured cloning supports many built-in types, including:

- Objects and arrays.
- Date.
- Map and Set.
- ArrayBuffer.
- Typed arrays.
- RegExp.
- BigInt.
- Circular references.

### **Example: circular references**

```js
const employee = {
  name: "John"
};

employee.self = employee;

const cloned = structuredClone(employee);

console.log(cloned.name); // John
console.log(cloned.self === cloned); // true
```

### **What cannot be cloned?**

Some values are not structured-cloneable, including:

- Functions.
- DOM nodes.
- WeakMap.
- WeakSet.
- Certain platform-specific objects.

For example:

```js
const employee = {
  name: "John",
  greet() {
    console.log("Hello");
  }
};

worker.postMessage(employee);
```

This can throw a `DataCloneError` because the object contains a function.

### **Structured Clone vs JSON Clone**

| Feature             | `structuredClone()`             | `JSON.parse(JSON.stringify())`                   |
| ------------------- | ------------------------------- | ------------------------------------------------ |
| Nested objects      | Yes                             | Yes                                              |
| Circular references | Yes                             | No                                               |
| Date                | Preserves Date                  | Converts to string                               |
| Map / Set           | Supports them                   | Usually becomes `{}`                             |
| BigInt              | Supports it                     | Throws                                           |
| Undefined values    | Preserves supported occurrences | Often omitted or converted to `null`             |
| Functions           | Cannot clone                    | Omitted or converted to `null` in some positions |
| Custom prototypes   | Not generally preserved         | Not preserved                                    |

**Important:** Structured cloning does not preserve arbitrary prototypes, property descriptors, getters/setters, or functions. It is not a universal replacement for every kind of deep clone.

## **7. Transferable Objects**

Structured cloning copies data. But for large binary data, copying can be expensive.

JavaScript provides **Transferable Objects** to move ownership of certain resources between execution contexts.

Common examples:

- `ArrayBuffer`
- `MessagePort`
- `ImageBitmap`
- `OffscreenCanvas` in supported contexts

### **Normal structured cloning**

```js
const buffer = new ArrayBuffer(1024 * 1024);

worker.postMessage({
  buffer
});
```

The buffer is cloned. For large buffers, this may require significant copying work.

### **Transfer ownership**

```js
const buffer = new ArrayBuffer(1024 * 1024);

worker.postMessage(
  { buffer },
  [buffer]
);

console.log(buffer.byteLength); // 0
```

After transfer, the original ArrayBuffer is detached and cannot be used normally by the sender.

### **Worker receives the buffer**

```js
self.onmessage = event => {
  const { buffer } = event.data;

  const view = new Uint8Array(buffer);

  view[0] = 100;

  self.postMessage({
    firstValue: view[0]
  });
};
```

### **Structured Clone vs Transferable**

| Feature           | Structured Clone              | Transferable                                                          |
| ----------------- | ----------------------------- | --------------------------------------------------------------------- |
| Behavior          | Copies supported data         | Transfers ownership                                                   |
| Original data     | Usually remains usable        | Transferred resource becomes detached or otherwise unusable by sender |
| Large binary data | Copying can be expensive      | Avoids copying the underlying resource                                |
| Use case          | Ordinary objects and messages | Large buffers and binary processing                                   |

**Real-world use case:** Uploading large files, processing audio/video, image transformations, and binary data pipelines.

## **8. SharedArrayBuffer**

Normally, Web Workers communicate by sending cloned messages or transferring ownership.

But sometimes multiple threads need to access the same memory.

JavaScript provides **SharedArrayBuffer** for this purpose.

A SharedArrayBuffer represents memory that can be shared between multiple execution contexts.

[JavaScript共享内存简介-CSDN博客](https://images.openai.com/static-rsc-4/URO87nEcZ9TgJYsojspMg32xV-WBu6g_bChCX1PUY996rds2JKp6z5GbV5p5KDNqr7REvwSLYCxyLVn8K-p1hbq4iXNSaRYw60Onz-y79pFIhBsX-ynAcjXqm2YsWKtwekTOrDo8oXY-eK62dINyrZa0yKyHb3Uzh3uWseP93kU?purpose=inline)

[blog.csdn.net](https://blog.csdn.net/cune1359/article/details/106845704?utm_source=chatgpt.com)

### **Example**

Main thread:

```js
const sharedBuffer = new SharedArrayBuffer(4);

const sharedArray = new Int32Array(sharedBuffer);

sharedArray[0] = 100;

worker.postMessage(sharedBuffer);
```

Worker thread:

```js
self.onmessage = event => {
  const sharedArray = new Int32Array(event.data);

  sharedArray[0] += 50;

  self.postMessage("Updated shared memory");
};
```

Main thread:

```js
worker.onmessage = () => {
  console.log(sharedArray[0]); // 150
};
```

Both threads access the same underlying shared memory.

Unlike transferring an ArrayBuffer, sending a SharedArrayBuffer does not detach the sender's memory.

### **Important SharedArrayBuffer security requirement**

In modern browsers, `SharedArrayBuffer` generally requires a secure, cross-origin-isolated context.

Typical HTTP response headers:

```text
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

An alternative supported embedder policy is `credentialless`.

Check availability:

```js
console.log(
  window.crossOriginIsolated
);
```

A value of `true` indicates that the page is cross-origin isolated.

**Important:** These headers can affect how your application loads third-party resources, embedded content, and cross-origin assets. Configure them carefully.

## **9. Atomics in JavaScript**

When multiple threads access shared memory, race conditions can occur.

Consider this operation:

```text
sharedArray[0] += 1;
```

This looks like one operation, but conceptually it consists of:

1. Read the current value.
2. Add one.
3. Write the new value.

Two threads can interleave these steps and overwrite each other's updates.

JavaScript provides **Atomics** to perform supported shared-memory operations atomically.

### **Example: Atomics.add()**

```js
const sharedBuffer = new SharedArrayBuffer(4);

const sharedArray = new Int32Array(sharedBuffer);

Atomics.add(sharedArray, 0, 1);

console.log(Atomics.load(sharedArray, 0)); // 1
```

`Atomics.add()` performs the addition as an atomic operation.

### **Important Atomics methods**

| Method                      | Purpose                                                                      |
| --------------------------- | ---------------------------------------------------------------------------- |
| `Atomics.load()`            | Atomically reads a value                                                     |
| `Atomics.store()`           | Atomically writes a value                                                    |
| `Atomics.add()`             | Atomically adds a value                                                      |
| `Atomics.sub()`             | Atomically subtracts a value                                                 |
| `Atomics.exchange()`        | Replaces a value and returns the previous value                              |
| `Atomics.compareExchange()` | Updates only when the current value matches the expected value               |
| `Atomics.wait()`            | Waits on a shared integer location; not available on the browser main thread |
| `Atomics.notify()`          | Wakes waiting agents                                                         |

These operations work with supported integer typed arrays over shared memory.

### **Example: compareExchange()**

```js
const buffer = new SharedArrayBuffer(4);

const array = new Int32Array(buffer);

Atomics.store(array, 0, 10);

const previousValue = Atomics.compareExchange(
  array,
  0,
  10,
  20
);

console.log(previousValue); // 10
console.log(Atomics.load(array, 0)); // 20
```

Explanation:

- Read the value at index 0.
- If it equals `10`, replace it with `20`.
- Return the previous value.

If the existing value is not `10`, no replacement occurs.

### **Atomics and synchronization**

Atomics are useful for:

- Shared counters.
- Locks and synchronization primitives.
- Producer-consumer queues.
- Coordination between Workers.
- High-performance shared-memory algorithms.

**Senior-level note:** Atomics do not automatically make an entire algorithm thread-safe. They provide atomic operations that you can use to build correct synchronization.

## **10. Race Conditions in JavaScript**

A **Race Condition** occurs when the result of an operation depends on the timing or ordering of concurrent operations.

JavaScript can experience race conditions even though ordinary JavaScript on a single thread executes one callback at a time.

This commonly happens with:

- Multiple API requests.
- Asynchronous operations.
- Shared memory between Workers.
- Multiple updates based on outdated state.
- Concurrent data processing.

### **Scenario 1: API request race condition**

Suppose a user searches for employees.

1. User searches for `John`.
2. First API request starts.
3. User quickly searches for `David`.
4. Second API request starts.
5. David's response arrives first.
6. John's response arrives afterward.

If both responses update the same state, the older result may overwrite the newer result.

```js
async function searchEmployees(query) {
  const response = await fetch(
    `/api/employees?search=${encodeURIComponent(query)}`
  );

  return response.json();
}

searchEmployees("John").then(console.log);
searchEmployees("David").then(console.log);
```

The response order is not guaranteed to match request order.

