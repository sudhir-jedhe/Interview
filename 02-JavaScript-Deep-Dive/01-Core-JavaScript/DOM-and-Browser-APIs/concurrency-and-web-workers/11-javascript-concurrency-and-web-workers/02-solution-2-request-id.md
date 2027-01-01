# Solution 2: Request ID

### **Solution 2: Request ID**

Another approach is to ignore outdated responses.

```js
let latestRequestId = 0;

async function searchEmployees(query) {
  const requestId = ++latestRequestId;

  const response = await fetch(
    `/api/employees?search=${encodeURIComponent(query)}`,
  );

  const data = await response.json();

  if (requestId !== latestRequestId) {
    return;
  }

  renderEmployees(data);
}
```

Only the latest request is allowed to update the UI.

### **Scenario 2: Shared memory race condition**

Suppose two Workers increment the same shared counter.

Conceptually, the following operation is unsafe:

```js
const value = sharedArray[0];

sharedArray[0] = value + 1;
```

Two Workers may read the same old value before either writes the incremented value.

For example:

```text
Initial counter = 10

Worker A reads 10
Worker B reads 10

Worker A writes 11
Worker B writes 11

Expected = 12
Actual   = 11
```

This is a lost-update race condition.

### **Solution: Atomics.add()**

```text
Atomics.add(sharedArray, 0, 1);
```

This ensures that the increment is atomic.

[Preventing .NET Race Conditions with Concurrency | Hussien Ali posted on the topic | LinkedIn](https://images.openai.com/static-rsc-4/-MaCTlurM2pBAJzxuPMH2WG-5QPeVuTuWUzjcKAveAi9URInkEy0ucctOeP4vGJcqyHlFzIH89CxstDq80gUbVJMBV_hdbP6QvgoM_ZndcIiZi13_GhkaLFhBLgOEEl20xtVr6SLUUcGaIRRlF9ZrIU2qkCBauBfMOl6iFOvU50?purpose=inline)

[linkedin.com](https://www.linkedin.com/posts/elhussienali_while-building-net-applications-activity-7419094991169441793-p0tg?utm_source=chatgpt.com)

## **11. Mutex and Locks with Atomics**

When multiple Workers access shared data, sometimes only one Worker should perform a particular operation at a time.

A **Mutex (Mutual Exclusion Lock)** allows one thread to enter a critical section while others wait.

A simplified mutex can be built using `Atomics.compareExchange()` and `Atomics.wait()`.

```js
function lock(mutex) {
  while (true) {
    if (Atomics.compareExchange(mutex, 0, 0, 1) === 0) {
      return;
    }

    Atomics.wait(mutex, 0, 1);
  }
}

function unlock(mutex) {
  Atomics.store(mutex, 0, 0);
  Atomics.notify(mutex, 0, 1);
}
```

Usage:

```js
const mutexBuffer = new SharedArrayBuffer(4);
const mutex = new Int32Array(mutexBuffer);

lock(mutex);

try {
  // Critical section
} finally {
  unlock(mutex);
}
```

**Important:**

- This is a simplified teaching example, not a production-ready synchronization library.
- `Atomics.wait()` cannot be used on the browser's main thread.
- A Worker can use blocking waits on supported shared integer locations.
- Production synchronization must account for errors, cancellation, lock ownership, deadlocks, and notification behavior.
- `Atomics.waitAsync()` is available in supporting environments for non-blocking waiting.

## **12. Offloading Heavy Computations in React**

Let's consider a real enterprise scenario.

**Scenario: Banking dashboard**

A banking application displays transaction records for thousands of customers.

It needs to:

- Calculate total transaction amounts.
- Categorize transactions.
- Filter suspicious transactions.
- Sort transactions.
- Generate financial summaries.

If all this work runs on the main thread, the UI may freeze.

A Web Worker can perform the calculation independently.

### **Project structure**

```text
src/
|
|-- components/
|   |
|   |-- TransactionDashboard.jsx
|
|-- workers/
|   |
|   |-- transaction.worker.js
|
|-- App.jsx
```

### **Step 1: Create Worker**

File: `transaction.worker.js`

```js
self.onmessage = (event) => {
  const { transactions } = event.data;

  try {
    const totalAmount = transactions.reduce(
      (total, transaction) => total + transaction.amount,
      0,
    );

    const creditTransactions = transactions.filter(
      (transaction) => transaction.type === "CREDIT",
    );

    const debitTransactions = transactions.filter(
      (transaction) => transaction.type === "DEBIT",
    );

    self.postMessage({
      success: true,
      result: {
        totalAmount,
        creditCount: creditTransactions.length,
        debitCount: debitTransactions.length,
      },
    });
  } catch (error) {
    self.postMessage({
      success: false,
      error: error.message,
    });
  }
};
```

### **Step 2: Integrate Worker with React**

File: `TransactionDashboard.jsx`

```js
import { useEffect, useRef, useState } from "react";

function TransactionDashboard({ transactions }) {
  const workerRef = useRef(null);

  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const worker = new Worker(
      new URL("../workers/transaction.worker.js", import.meta.url),
      { type: "module" },
    );

    workerRef.current = worker;

    worker.onmessage = (event) => {
      const { success, result, error } = event.data;

      if (success) {
        setSummary(result);
        setError("");
      } else {
        setError(error);
      }

      setLoading(false);
    };

    worker.onerror = (event) => {
      setError(event.message || "Worker execution failed");
      setLoading(false);
    };

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!workerRef.current) return;

    setLoading(true);

    workerRef.current.postMessage({
      transactions,
    });
  }, [transactions]);

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      {loading && <p>Calculating summary...</p>}

      {summary && (
        <>
          <p>Total Amount: {summary.totalAmount}</p>
          <p>Credit Transactions: {summary.creditCount}</p>
          <p>Debit Transactions: {summary.debitCount}</p>
        </>
      )}
    </div>
  );
}

export default TransactionDashboard;
```

### **How it works**

1. React creates a Worker when the component mounts.
2. Transaction data is sent using `postMessage()`.
3. The Worker calculates the transaction summary.
4. The Worker returns the result.
5. React updates the component state.
6. When the component unmounts, the Worker is terminated.

**Production improvement:** The example above is a starting point. For rapidly changing transaction data, add request IDs so an older calculation cannot overwrite a newer result. Also validate input, handle Worker initialization failures, and consider transferring large binary inputs instead of repeatedly cloning them.

### **Step 3: Prevent stale Worker responses**

This is particularly important in enterprise applications.

```js
import { useEffect, useRef, useState } from "react";

function TransactionDashboard({ transactions }) {
  const workerRef = useRef(null);
  const requestIdRef = useRef(0);

  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const worker = new Worker(
      new URL("../workers/transaction.worker.js", import.meta.url),
      { type: "module" },
    );

    workerRef.current = worker;

    worker.onmessage = (event) => {
      const { requestId, result } = event.data;

      if (requestId !== requestIdRef.current) {
        return;
      }

      setSummary(result);
      setLoading(false);
    };

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!workerRef.current) return;

    const requestId = ++requestIdRef.current;

    setLoading(true);

    workerRef.current.postMessage({
      requestId,
      transactions,
    });
  }, [transactions]);

  return (
    <div>
      {loading && <p>Calculating...</p>}

      {summary && <p>Total: {summary.totalAmount}</p>}
    </div>
  );
}

export default TransactionDashboard;
```

Update the Worker to return the same request ID:

```js
self.onmessage = (event) => {
  const { requestId, transactions } = event.data;

  const totalAmount = transactions.reduce(
    (total, transaction) => total + transaction.amount,
    0,
  );

  self.postMessage({
    requestId,
    result: { totalAmount },
  });
};
```

This prevents stale results from replacing newer results.

However, it does not cancel an older calculation. If calculations are expensive, implement cancellation or terminate and recreate the Worker when appropriate.

## **13. Web Worker vs Service Worker vs WebSocket**

These technologies solve different problems.

| Feature                    | Web Worker                        | Service Worker                                              | WebSocket                             |
| -------------------------- | --------------------------------- | ----------------------------------------------------------- | ------------------------------------- |
| Main purpose               | Background JavaScript computation | Network request interception, caching, offline capabilities | Real-time bidirectional communication |
| Separate execution context | Yes                               | Yes                                                         | No separate Worker context by itself  |
| DOM access                 | No                                | No                                                          | Not applicable                        |
| Background calculation     | Yes                               | Possible, but not its primary purpose                       | No                                    |
| Offline support            | No built-in offline lifecycle     | Yes, with caching strategies                                | No built-in offline persistence       |
| Typical usage              | Heavy calculations                | PWA caching and push notifications                          | Chat and live dashboards              |

### **When should you use each?**

- **Web Worker:** Large calculations, file processing, data transformations.
- **Service Worker:** Offline applications, caching, push notifications.
- **WebSocket:** Real-time stock prices, notifications, chat messages.

## **14. When NOT to Use Web Workers**

Workers introduce additional complexity.

Avoid creating a Worker for every small calculation.

Potential disadvantages:

1. Worker initialization has overhead.
2. Data cloning can be expensive.
3. Communication requires serialization or transferable/shared memory.
4. Workers cannot directly manipulate the DOM.
5. Debugging can be more complicated.
6. Managing Worker lifecycle requires cleanup.
7. Small tasks may be faster on the main thread.

### **Decision table**

| Scenario                                         | Recommended approach                   |
| ------------------------------------------------ | -------------------------------------- |
| Small array filtering                            | Main thread                            |
| Large data transformation                        | Web Worker                             |
| Huge CSV parsing                                 | Web Worker                             |
| Complex financial calculations                   | Web Worker                             |
| Simple button click handler                      | Main thread                            |
| Real-time bidirectional messages                 | WebSocket                              |
| Offline caching                                  | Service Worker                         |
| Large image processing                           | Web Worker with suitable image APIs    |
| Animation                                        | `requestAnimationFrame()`              |
| Heavy computation shared across multiple Workers | Consider SharedArrayBuffer and Atomics |

## **15. Performance Optimization: Main Thread vs Worker**

For a senior React developer, the important question is not simply whether a Worker can perform a calculation. It is whether moving the work actually improves application responsiveness.

Consider this comparison:

**Without Web Worker**

Main thread blocked

Main Thread

React UI

Heavy calculation — 3 seconds

User interactions resume

**With Web Worker**

**Main Thread**

React UI

User interactions

Receive result

**Worker Thread**

Receive data

Heavy calculation

Send result

### **Performance measurement**

Use the Performance API to measure the execution time of a calculation.

```js
const start = performance.now();

const result = performCalculation();

const end = performance.now();

console.log("Execution time:", end - start, "ms");
```

For Worker calculations, measure both:

- Main-thread responsiveness.
- Total time from sending the request until receiving the result.

A Worker can improve responsiveness even if the total elapsed time is slightly higher due to communication overhead.

## **16. Senior-Level Interview Questions and Answers**

### **Q1. JavaScript is single-threaded. How can Web Workers execute JavaScript concurrently?**

JavaScript on the main thread executes one task at a time. Web Workers provide separate JavaScript execution contexts that can run independently on different threads. They communicate through message passing or shared memory.

### **Q2. What is the difference between concurrency and parallelism?**

- **Concurrency:** Multiple tasks make progress during overlapping periods.
- **Parallelism:** Multiple tasks execute simultaneously on different processing resources.

Web Workers can provide parallel execution when the browser schedules them on separate CPU cores.

### **Q3. Can Web Workers access the DOM?**

No. Workers do not have direct access to `window` or `document`. They communicate with the main thread, which performs DOM-related work.

### **Q4. How do Web Workers communicate with the main thread?**

Using `postMessage()` and message events. Messages normally use structured cloning, but transferable objects can transfer ownership of supported resources.

### **Q5. What is Structured Cloning?**

It is an algorithm that copies supported JavaScript values between execution contexts. It supports many built-in types, including Date, Map, Set, ArrayBuffer, and circular references, but not functions or arbitrary custom prototypes.

### **Q6. What is the difference between ArrayBuffer and SharedArrayBuffer?**

- `ArrayBuffer` represents memory that can be cloned or transferred.
- `SharedArrayBuffer` represents memory that can be accessed by multiple execution contexts.

### **Q7. Why do we need Atomics?**

When multiple Workers access shared memory, operations can interleave and produce race conditions. Atomics provides operations such as `add`, `load`, `store`, and `compareExchange` for safe coordination.

### **Q8. What is a race condition?**

A race condition occurs when the outcome depends on the timing or ordering of concurrent operations. It can happen with asynchronous API requests as well as multiple threads accessing shared memory.

### **Q9. What is the difference between **`worker.terminate()`** and **`self.close()`**?**

- `worker.terminate()` immediately terminates a Worker from the owning context.
- `self.close()` closes the Worker from inside the Worker itself.

### **Q10. Can we use **`fetch()`** inside a Web Worker?**

Yes. Workers support `fetch()` and can perform network requests without blocking the page's main JavaScript thread.

### **Q11. Can React components execute inside a Web Worker?**

Normal React DOM rendering cannot execute inside a standard Web Worker because Workers do not have DOM access. Workers can perform computations and return results for React components to render.

### **Q12. What is the difference between Web Worker and Service Worker?**

A Web Worker is primarily used for background computation. A Service Worker acts as a network proxy for its controlled pages and supports capabilities such as caching, offline experiences, and push notifications.

### **Q13. When would you use SharedArrayBuffer instead of postMessage?**

Use SharedArrayBuffer when multiple execution contexts need frequent access to shared memory and the performance benefits justify the synchronization complexity. For ordinary communication, `postMessage()` is usually simpler and safer.

### **Q14. How would you process one million records in React without freezing the UI?**

I would profile the processing first, then move expensive transformations into a Dedicated Worker. I would use request IDs to ignore stale responses, transfer large binary data where possible, clean up the Worker lifecycle, and measure main-thread responsiveness.

### **Q15. Does **`useTransition()`** replace Web Workers?**

No. `useTransition()` allows React to prioritize urgent and non-urgent updates. It does not move CPU-intensive JavaScript calculations to another thread. Web Workers are suitable for moving computational work away from the main thread.

### **Q16. What are the disadvantages of Web Workers?**

Worker initialization, message passing, structured cloning, lifecycle management, debugging complexity, and lack of direct DOM access. For small operations, these costs may outweigh the benefits.

### **Q17. What happens if a Worker throws an error?**

The Worker can dispatch an `error` event to its owner. The main thread can handle it through `worker.onerror`. Message deserialization errors can be handled using `worker.onmessageerror`.

### **Q18. How do you prevent race conditions when multiple Worker requests are running?**

Use request IDs, version numbers, cancellation protocols, or separate Workers depending on the problem. For shared-memory operations, use Atomics and appropriate synchronization.

## **17. Quick Revision Sheet**

| Topic                | Key concept                                    |
| -------------------- | ---------------------------------------------- |
| Main Thread          | Handles normal page JavaScript and UI work     |
| Worker Thread        | Executes JavaScript independently              |
| Web Worker           | Background JavaScript execution                |
| `postMessage()`      | Communication between contexts                 |
| Structured Clone     | Copies supported data                          |
| Transferable         | Transfers ownership of supported resources     |
| ArrayBuffer          | Binary memory buffer                           |
| SharedArrayBuffer    | Memory shared across execution contexts        |
| Atomics              | Atomic shared-memory operations                |
| Race Condition       | Result depends on operation ordering           |
| Mutex                | Coordinates exclusive access                   |
| `worker.terminate()` | Terminates Worker immediately                  |
| Service Worker       | Network interception, caching, offline support |
| `useTransition()`    | Prioritizes React updates                      |
| Web Worker + React   | Offloads heavy computation                     |

## **18. Practical Interview Exercise**

Imagine you are developing an enterprise insurance application.

The application imports an Excel file containing 500,000 policy records.

It needs to:

1. Parse the file.
2. Validate policy numbers.
3. Calculate premiums.
4. Identify duplicate records.
5. Generate a summary.
6. Display the result in React.

**Interview question:** How would you design this without freezing the UI?

A strong senior-level answer should cover:

- Use a Web Worker for CPU-intensive parsing and calculations.
- Use a suitable Excel parsing library that supports Worker execution.
- Send the file or transferable data to the Worker.
- Process records in batches where practical.
- Return progress updates and the final summary through messages.
- Use request IDs to avoid stale results.
- Support cancellation and error handling.
- Keep React responsible for UI rendering.
- Profile memory usage for large datasets.
- Consider streaming or incremental processing rather than retaining the entire dataset in memory.

**My recommended next topic:** JavaScript Modules and Bundlers — ES Modules, CommonJS, Tree Shaking, Code Splitting, Dynamic Imports, Webpack, Vite, Module Federation, and how React applications are bundled and optimized for production.
