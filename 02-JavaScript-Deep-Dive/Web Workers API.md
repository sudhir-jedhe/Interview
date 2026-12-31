# **Web Workers API – Complete Guide for Senior React Interviews**

A **Web Worker** allows JavaScript to execute in a background thread, separate from the browser's main UI thread.

It helps prevent CPU-intensive JavaScript operations from blocking the user interface.

For example, imagine a React application processing 100,000 financial transactions. Performing expensive filtering, sorting, or calculations on the main thread can make the UI unresponsive.

A Web Worker moves that computation into a separate thread.

[Boosting React App Performance with Web Workers and Offloading Tasks | by Abhishek Pragada | Medium](https://images.openai.com/static-rsc-4/2aS-hKKZscvcFxVLFZbfysZrLtVwvSGBXPJmSqWRDV_txPdjRVuSxZVVatVXSW_F8yk_3oKQT_FH7mmfFf6wCC0E5OnB0jTyz3dD_Gq8XOwu8MC3NGwtpRqI6G23vrx0nNNosfn_mRLxE_5-lC1-gxCtuu0mbdpESVEnuSWrHSs?purpose=inline)

[medium.com](https://medium.com/%40abhi.venkata54/boosting-react-app-performance-with-web-workers-and-offloading-tasks-c45de476b707?utm_source=chatgpt.com)

## **Part 1: Web Worker fundamentals**

### **1. What is a Web Worker?**

A Web Worker is a browser feature that executes JavaScript independently of the main thread.

Main thread responsibilities:

- React rendering.
- DOM manipulation.
- User interactions.
- Browser UI updates.

Worker responsibilities:

- Heavy calculations.
- Large data processing.
- Searching and filtering datasets.
- Image processing.
- Parsing large JSON files.

Example:

**main.js**

```javascript
const worker = new Worker("./worker.js");

worker.postMessage(100000);

worker.onmessage = (event) => {
  console.log("Result:", event.data);
};
```

**worker.js**

```javascript
self.onmessage = (event) => {
  const count = event.data;

  let result = 0;

  for (let i = 0; i < count; i++) {
    result += i;
  }

  self.postMessage(result);
};
```

The worker performs the calculation without blocking the main thread.

### **2. Why do we need Web Workers?**

Consider this example without a worker:

```javascript
function calculate() {
  let result = 0;

  for (let i = 0; i < 10_000_000_000; i++) {
    result += i;
  }

  return result;
}
```

If this runs on the main thread:

- UI rendering gets delayed.
- Buttons may stop responding.
- Animations become sluggish.
- The browser may report an unresponsive page.

With a Web Worker, the computation runs in another thread, allowing the main thread to continue handling UI work.

**Important:** Web Workers don't automatically make an algorithm faster. They move work off the main thread, and communication and data-copying costs still matter.

### **3. Main thread vs Web Worker**

| Main thread             | Web Worker                                   |
| ----------------------- | -------------------------------------------- |
| Runs UI JavaScript      | Runs background JavaScript                   |
| Can access DOM          | Cannot directly access DOM                   |
| Handles React rendering | Cannot render React DOM                      |
| Handles user events     | Handles worker messages                      |
| Can access `window`     | Uses `self` / `globalThis` worker context    |
| Can create workers      | Can create workers in supported worker types |

### **4. How does communication work?**

Workers communicate with the main thread using messages.

**Main thread (React)**

worker.postMessage(data)

Message passing

**Web Worker**

self.onmessage → process → self.postMessage

Main thread:

```javascript
worker.postMessage({
  type: "CALCULATE",
  payload: [10, 20, 30],
});
```

Worker:

```javascript
self.onmessage = (event) => {
  const { type, payload } = event.data;

  if (type === "CALCULATE") {
    const result = payload.reduce((sum, value) => sum + value, 0);

    self.postMessage({
      type: "RESULT",
      payload: result,
    });
  }
};
```

### **5. What is the difference between&#x20;**`postMessage()`**&#x20;and&#x20;**`onmessage`**?**

- `postMessage()` sends a message to another thread.
- `onmessage` receives the message.

```javascript
// Main thread
worker.postMessage("Hello Worker");

// Worker
self.onmessage = (event) => {
  console.log(event.data);
};

// Worker sends a response
self.postMessage("Hello Main Thread");

// Main thread receives it
worker.onmessage = (event) => {
  console.log(event.data);
};
```

### **6. Can a Web Worker access the DOM?**

No.

A normal dedicated Web Worker cannot directly access:

- `document`
- DOM elements
- `window`
- React components
- React state

It can use various worker-compatible APIs, depending on browser support, such as:

- `fetch`
- `setTimeout`
- `URL`
- `Blob`
- `TextEncoder`
- `crypto`
- `OffscreenCanvas` in supported environments.

### **7. What are the different types of Web Workers?**

[Web Workers Explained & How To Use Them | Vayce](https://images.openai.com/static-rsc-4/kU-r_zFOI-OqlprD4ZYj2-HbrkYYjb1RP1Cbx-zzfDnwy8O0kIh0ejKicpGuC9nysEdHA-yX7i-DBdgs--zWgWfCbX8bIgHVpRxgLR9a5aesFKes6cvF_x09J_NAWdn7sD1es2FdB_t4N-ZRRG3sZnRl-IW4rPeOIU1GCibhz8k?purpose=inline)

**Dedicated Worker**

Used by one owning document or worker.

Example: processing a large CSV file in one React application.

[javascript - What is shared worker? Different between worker vs shared worker? - Stack Overflow](https://images.openai.com/static-rsc-4/c_WAfXXw85w_iz7QpttzktR1RzjZzqFtaqdzRKXo7GGoQ9I6nhw5hMFI76cU_hUYugAQRnlP-90GD0m6HOxhK2h7_JZ880G-nxyURlI32UvskbSOo6sWiv1JWQ113pzx9pd4Bh3ynPxDp62m0oUEwZft4-Lm3JfN_6_8Lrcq42Y?purpose=inline)

**Shared Worker**

Can be connected to by multiple same-origin browsing contexts.

Example: coordinating shared background work between tabs.

[Técnicas comuns para criar aplicativos off-line  |  web.dev](https://images.openai.com/static-rsc-4/Ye2tnOeaEGXNdArulWrgtjkxb1GfQ24VDasm3QEQox2x3E7yEY5bYsKT9Siz4j5brnUqgcf_CN_xQpvcxJAIo0020Jai3kKcBnNYPMkksVqPlOnrkDi0a2szsqgI8qxxDiq7M_M5UXnRPAabq80SHSAljF_A3hQpit8C6zs8Ums?purpose=inline)

**Service Worker**

Runs separately from the page and can intercept network requests and support offline experiences.

Example: PWA caching and background synchronization where supported.

Do not confuse Service Workers with Dedicated Workers. Their lifecycles and responsibilities are different.

### **8. What is&#x20;**`terminate()`**?**

It immediately stops a dedicated worker.

```javascript
const worker = new Worker("./worker.js");

worker.terminate();
```

The worker cannot continue executing or send further messages after termination.

You can also let a worker close itself:

```javascript
self.close();
```

Use termination when a component or task no longer needs the worker.

### **9. What is&#x20;**`importScripts()`**?**

Classic workers can import additional JavaScript files:

```javascript
importScripts("math-utils.js");

self.onmessage = (event) => {
  self.postMessage(addNumbers(event.data));
};
```

For module workers, use ES module imports instead:

```javascript
import { addNumbers } from "./math-utils.js";
```

Create a module worker with:

```javascript
const worker = new Worker(new URL("./worker.js", import.meta.url), {
  type: "module",
});
```

### **10. What is the difference between structured cloning and transferables?**

By default, `postMessage()` uses the structured clone algorithm to copy supported data.

```javascript
worker.postMessage({
  name: "React",
  values: [10, 20, 30],
});
```

Large data structures may have significant copying costs.

Transferable objects allow ownership to move between threads instead of copying the underlying data.

Example with `ArrayBuffer`:

```javascript
const buffer = new ArrayBuffer(1024);

worker.postMessage(buffer, [buffer]);

// The original buffer is now detached.
console.log(buffer.byteLength); // 0
```

The worker receives ownership of the buffer.

**Senior interview point:** Transferables improve performance for large binary data, but the sending thread loses access to the transferred buffer.

## **Part 2: React + TypeScript implementation**

### **11. Create a Web Worker in React**

Project structure:

```plaintext
src/
 ├── workers/
 │    └── calculation.worker.ts
 ├── hooks/
 │    └── useCalculationWorker.ts
 └── App.tsx
```

**calculation.worker.ts**

```typescript
self.onmessage = (event: MessageEvent<number>) => {
  const count = event.data;

  let result = 0;

  for (let i = 0; i < count; i++) {
    result += i;
  }

  self.postMessage(result);
};

export {};
```

**App.tsx**

```typescript
import { useState } from "react";

export default function App() {
  const [result, setResult] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const calculate = () => {
    const worker = new Worker(
      new URL("./workers/calculation.worker.ts", import.meta.url),
      { type: "module" }
    );

    setLoading(true);

    worker.onmessage = (event: MessageEvent<number>) => {
      setResult(event.data);
      setLoading(false);
      worker.terminate();
    };

    worker.onerror = () => {
      setLoading(false);
      worker.terminate();
    };

    worker.postMessage(100_000_000);
  };

  return (
    <div>
      <button onClick={calculate} disabled={loading}>
        Calculate
      </button>

      {loading && <p>Calculating...</p>}

      {result !== null && <p>Result: {result}</p>}
    </div>
  );
}
```

With Vite, `new URL(..., import.meta.url)` is a convenient way to reference a worker module.

### **12. Create a reusable&#x20;**`useWorker`**&#x20;custom hook**

A production-oriented hook should manage:

- Worker initialization.
- Messages.
- Errors.
- Worker cleanup.
- Component unmount.
- Worker termination.

```typescript
import { useCallback, useEffect, useRef, useState } from "react";

export function useCalculationWorker() {
  const workerRef = useRef<Worker | null>(null);

  const [result, setResult] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const worker = new Worker(
      new URL("../workers/calculation.worker.ts", import.meta.url),
      { type: "module" },
    );

    workerRef.current = worker;

    worker.onmessage = (event: MessageEvent<number>) => {
      setResult(event.data);
      setLoading(false);
    };

    worker.onerror = (event) => {
      setError(event.message || "Worker failed");
      setLoading(false);
    };

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  const calculate = useCallback((count: number) => {
    if (!workerRef.current) return;

    setLoading(true);
    setError(null);

    workerRef.current.postMessage(count);
  }, []);

  return {
    calculate,
    result,
    loading,
    error,
  };
}
```

Usage:

```typescript
function Dashboard() {
  const { calculate, result, loading, error } =
    useCalculationWorker();

  return (
    <div>
      <button
        onClick={() => calculate(100_000_000)}
        disabled={loading}
      >
        Calculate
      </button>

      {loading && <p>Processing...</p>}
      {error && <p role="alert">{error}</p>}
      {result !== null && <p>{result}</p>}
    </div>
  );
}
```

This is a basic single-task hook. If users can start multiple jobs, add job IDs and a request/response protocol so responses cannot be confused.

## **Part 3: 12 Web Worker interview questions**

| #   | Question                                  | Key interview point                                  |
| --- | ----------------------------------------- | ---------------------------------------------------- |
| 1   | Why use Web Workers?                      | Keep CPU-heavy tasks off the main thread.            |
| 2   | Can workers access DOM?                   | No direct DOM access.                                |
| 3   | How do workers communicate?               | Message passing.                                     |
| 4   | What is `terminate()`?                    | Immediately terminates a worker.                     |
| 5   | What is a Shared Worker?                  | Can serve multiple connected contexts.               |
| 6   | Web Worker vs Service Worker?             | Computation vs network/offline lifecycle.            |
| 7   | What is structured cloning?               | Copies supported message data.                       |
| 8   | What are transferable objects?            | Transfer ownership without copying.                  |
| 9   | Can workers make API requests?            | Yes, using supported APIs such as `fetch`.           |
| 10  | How do you handle worker errors?          | `error`, `messageerror`, and Promise/task protocols. |
| 11  | How do you cancel worker operations?      | Cooperative cancellation or termination.             |
| 12  | How do you optimize worker communication? | Batch messages and use transferables.                |

## **Part 4: 10 practical coding exercises**

**Practice tracker**

# **0/10**

Build a background calculator using a Web Worker.

Process 100,000 records without blocking React rendering.

Implement a reusable useWorker custom hook.

Build a CSV parser using a worker.

Implement search across 1 million records using a worker.

Build a worker pool with three concurrent workers.

Implement job IDs to prevent stale worker responses.

Implement cancellation of a running worker task.

Transfer an ArrayBuffer instead of copying it.

Build an image-processing worker using OffscreenCanvas.

## **Part 5: Senior-level scenarios**

These are especially useful for frontend architecture interviews.

**Scenario 1: A worker receives 100 search requests quickly. How do you prevent stale results?**

Use a unique request ID for every search. The worker returns that ID with its result. The React component accepts only the result corresponding to the latest request.

**Scenario 2: A worker is processing a 2 GB file. How do you manage memory?**

- Process the file in chunks using `Blob.slice()`.
- Avoid reading the entire file into one large ArrayBuffer.
- Transfer buffers when appropriate.
- Release references when processing finishes.
- Report progress to the main thread.

**Scenario 3: A user navigates away while a worker is running. What happens?**

If the worker belongs to that component, terminate it during effect cleanup. If the task must continue across routes, move worker ownership into an application-level service.

**Scenario 4: Can multiple workers process data simultaneously?**

Yes. Use a worker pool with a bounded concurrency limit, a task queue, and job IDs.

**Scenario 5: How do you cancel a running worker task?**

Two approaches:

1. `worker.terminate()` — stops the entire worker immediately.
2. Cooperative cancellation — send a cancellation message and let the worker stop at a safe checkpoint.

For a worker that handles multiple jobs, cooperative cancellation is usually more flexible.

**Scenario 6: When would you avoid Web Workers?**

- Small, inexpensive calculations.
- Tasks dominated by network latency.
- Work requiring direct DOM access.
- Operations where serialization and message overhead exceed the computation cost.

## **Part 6: Web Workers vs other browser APIs**

| API                     | Primary purpose                                |
| ----------------------- | ---------------------------------------------- |
| Web Worker              | Background JavaScript computation              |
| Service Worker          | Network interception, offline support          |
| Shared Worker           | Shared worker execution across contexts        |
| Worklet                 | Specialized browser rendering/audio processing |
| `requestAnimationFrame` | Schedule work before browser repaint           |
| `requestIdleCallback`   | Schedule non-urgent work during idle periods   |

**Recommended learning order:** Dedicated Worker → React hook → job IDs and cancellation → worker pool → transferable objects → CSV/image processing.

The next best hands-on project is a **React + TypeScript Worker Pool with three workers, job IDs, progress reporting, cancellation, and stale-result protection**.

Let's implement all **10 Web Worker exercises as one complete React + TypeScript project using Vite**, rather than building 10 disconnected demos.

The project will demonstrate the architecture expected in a senior frontend interview: worker communication, concurrency, cancellation, progress tracking, memory management, and React integration.

# **Web Worker Master Project**

**Project implementation**

10 modules

# **0 / 10**

All modules start as unimplemented exercises.

| Module | Feature                             |
| ------ | ----------------------------------- |
| 01     | Background calculator               |
| 02     | Process 100,000 records             |
| 03     | Reusable `useWorker` hook           |
| 04     | CSV parsing worker                  |
| 05     | Search 1 million records            |
| 06     | Three-worker pool                   |
| 07     | Job IDs and stale-result protection |
| 08     | Task cancellation                   |
| 09     | ArrayBuffer transfer                |
| 10     | OffscreenCanvas image processing    |

## **1. Project architecture**

```plaintext
web-worker-master/
│
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   │
│   ├── components/
│   │   ├── Calculator.tsx
│   │   ├── RecordProcessor.tsx
│   │   ├── CsvParser.tsx
│   │   ├── SearchMillion.tsx
│   │   ├── WorkerPoolDemo.tsx
│   │   └── ImageProcessor.tsx
│   │
│   ├── hooks/
│   │   └── useWorker.ts
│   │
│   ├── workers/
│   │   ├── calculator.worker.ts
│   │   ├── records.worker.ts
│   │   ├── csv.worker.ts
│   │   ├── search.worker.ts
│   │   ├── pool.worker.ts
│   │   └── image.worker.ts
│   │
│   ├── services/
│   │   └── WorkerPool.ts
│   │
│   └── types/
│       └── worker.ts
│
└── package.json
```

## **2. Create the project**

```bash
npm create vite@latest web-worker-master -- --template react-ts

cd web-worker-master

npm install

npm run dev
```

## **3. Define a common worker communication protocol**

Instead of sending arbitrary values, use typed messages with unique job IDs.

`src/types/worker.ts`

```typescript
export type WorkerRequest<T = unknown> = {
  id: string;
  type: string;
  payload: T;
};

export type WorkerResponse<T = unknown> = {
  id: string;
  type: "SUCCESS" | "PROGRESS" | "ERROR" | "CANCELLED";
  payload?: T;
  progress?: number;
  error?: string;
};
```

Why job IDs?

Imagine the user searches:

```plaintext
react
redux
```

The first request might finish after the second request.

Without IDs, an older result could overwrite the latest result.

With IDs, React can identify which result belongs to which request.

# **4. Exercise 1 – Background calculator**

**Goal:** Move a CPU-intensive calculation away from the main thread.

`src/workers/calculator.worker.ts`

```typescript
self.onmessage = (event: MessageEvent) => {
  const { id, number } = event.data;

  let result = 0;

  for (let i = 0; i < number; i++) {
    result += i;
  }

  self.postMessage({
    id,
    result,
  });
};

export {};
```

`src/components/Calculator.tsx`

```typescript
import { useRef, useState, useEffect } from "react";

export default function Calculator() {
  const workerRef = useRef<Worker | null>(null);

  const [result, setResult] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const worker = new Worker(
      new URL("../workers/calculator.worker.ts", import.meta.url),
      { type: "module" }
    );

    workerRef.current = worker;

    worker.onmessage = (event) => {
      setResult(event.data.result);
      setLoading(false);
    };

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  const calculate = () => {
    setLoading(true);

    workerRef.current?.postMessage({
      id: crypto.randomUUID(),
      number: 100_000_000,
    });
  };

  return (
    <section>
      <h2>Background Calculator</h2>

      <button onClick={calculate} disabled={loading}>
        Calculate
      </button>

      {loading && <p>Calculating...</p>}

      {result !== null && <p>Result: {result}</p>}
    </section>
  );
}
```

**Interview discussion:** Why doesn't the calculation freeze React rendering? Because the CPU-intensive loop executes on a separate worker thread.

# **5. Exercise 2 – Process 100,000 records**

Generate records on the main thread and send them to a worker for processing.

`src/workers/records.worker.ts`

```typescript
type RecordItem = {
  id: number;
  name: string;
  amount: number;
};

self.onmessage = (
  event: MessageEvent<{ id: string; records: RecordItem[] }>,
) => {
  const { id, records } = event.data;

  const result = records
    .filter((record) => record.amount > 500)
    .map((record) => ({
      ...record,
      category: record.amount > 1000 ? "High" : "Medium",
    }));

  self.postMessage({
    id,
    result,
  });
};

export {};
```

`src/components/RecordProcessor.tsx`

```typescript
import { useEffect, useRef, useState } from "react";

type RecordItem = {
  id: number;
  name: string;
  amount: number;
};

export default function RecordProcessor() {
  const workerRef = useRef<Worker | null>(null);
  const [result, setResult] = useState<RecordItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const worker = new Worker(
      new URL("../workers/records.worker.ts", import.meta.url),
      { type: "module" }
    );

    workerRef.current = worker;

    worker.onmessage = (event) => {
      setResult(event.data.result);
      setLoading(false);
    };

    return () => worker.terminate();
  }, []);

  const processRecords = () => {
    const records: RecordItem[] = Array.from(
      { length: 100_000 },
      (_, i) => ({
        id: i + 1,
        name: `Transaction ${i + 1}`,
        amount: Math.floor(Math.random() * 5000),
      })
    );

    setLoading(true);

    workerRef.current?.postMessage({
      id: crypto.randomUUID(),
      records,
    });
  };

  return (
    <section>
      <h2>100,000 Records</h2>

      <button onClick={processRecords} disabled={loading}>
        Process records
      </button>

      <p>Processed: {result.length}</p>
      {loading && <p>Processing...</p>}
    </section>
  );
}
```

Senior-level consideration: Creating 100,000 objects and serializing them can itself consume main-thread time and memory. For a production application, consider generating or loading data in chunks, and transferring typed-array buffers where possible.

# **6. Exercise 3 – Reusable&#x20;**`useWorker`**&#x20;hook**

Let's create a generic hook that can work with different worker implementations.

`src/hooks/useWorker.ts`

```typescript
import { useCallback, useEffect, useRef, useState } from "react";

type WorkerStatus = "idle" | "running" | "success" | "error";

export function useWorker<Input, Output>(createWorker: () => Worker) {
  const workerRef = useRef<Worker | null>(null);
  const currentJobRef = useRef<string | null>(null);

  const [result, setResult] = useState<Output | null>(null);
  const [status, setStatus] = useState<WorkerStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const worker = createWorker();
    workerRef.current = worker;

    worker.onmessage = (event) => {
      const response = event.data;

      if (response.id !== currentJobRef.current) return;

      if (response.type === "SUCCESS") {
        setResult(response.payload);
        setStatus("success");
      }

      if (response.type === "ERROR") {
        setError(response.error);
        setStatus("error");
      }
    };

    worker.onerror = (event) => {
      setError(event.message || "Worker failed");
      setStatus("error");
    };

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, [createWorker]);

  const execute = useCallback((payload: Input) => {
    const id = crypto.randomUUID();

    currentJobRef.current = id;

    setStatus("running");
    setError(null);
    setResult(null);

    workerRef.current?.postMessage({
      id,
      type: "PROCESS",
      payload,
    });

    return id;
  }, []);

  return {
    execute,
    result,
    status,
    error,
  };
}
```

Important: Pass `createWorker` as a stable function, such as a module-level factory. Otherwise, a new function identity on every render can cause the effect to terminate and recreate the worker.

Also, this basic hook supports one active logical request at a time. The worker protocol must return matching response IDs.

## **7. Remaining exercises – Implementation requirements**

These modules build on the same communication protocol.

| Exercise                 | Implementation approach                | Important edge case                     |
| ------------------------ | -------------------------------------- | --------------------------------------- |
| 04 CSV parser            | Read file and parse rows in worker     | Quoted commas, escaped quotes, newlines |
| 05 Million-record search | Worker-side indexing and filtering     | Stale search results                    |
| 06 Three-worker pool     | Queue tasks and assign to free workers | Worker crash and retry                  |
| 07 Job IDs               | UUID per task and response validation  | Out-of-order responses                  |
| 08 Cancellation          | Cooperative cancellation messages      | Worker blocked in synchronous loop      |
| 09 ArrayBuffer           | Transfer ownership via transfer list   | Sender buffer becomes detached          |
| 10 OffscreenCanvas       | Transfer canvas control to worker      | Browser support and canvas lifecycle    |

### **Important cancellation detail**

A synchronous worker loop cannot receive a cancellation message while it is blocking its own event loop.

For cooperative cancellation, divide work into chunks and yield between chunks:

```typescript
async function processInChunks(total: number, isCancelled: () => boolean) {
  let result = 0;

  for (let start = 0; start < total; start += 10_000) {
    if (isCancelled()) {
      return null;
    }

    const end = Math.min(start + 10_000, total);

    for (let i = start; i < end; i++) {
      result += i;
    }

    await new Promise<void>((resolve) => setTimeout(resolve, 0));
  }

  return result;
}
```

The yield gives the worker an opportunity to process incoming cancellation messages.

### **Important worker-pool detail**

A three-worker pool should have:

- Exactly three worker instances.
- A pending task queue.
- One active task per worker.
- A unique ID per task.
- A cancellation mechanism.
- Error and crash handling.
- Cleanup when the pool is destroyed.

Do not create a new worker for every task. Reuse the three workers.

## **8. How the completed application should look**

# **Web Worker Lab**

Proposed application dashboard

**Calculator**

CPU processing

**Data processor**

100K records

**CSV parser**

File processing

**Million search**

Background search

**Worker pool**

3 concurrent workers

**Image processor**

OffscreenCanvas

**Advanced monitoring**

- Task ID and worker ID.
- Pending and running jobs.
- Progress percentage.
- Cancel and retry actions.
- Worker errors and completion status.

**Recommended implementation sequence:** Finish Exercises 1–3 first, then build the CSV parser and million-record search. After that, implement the three-worker pool, cancellation, and transferables. Finish with OffscreenCanvas.

The most valuable senior interview exercise is the three-worker pool with job IDs, cancellation, progress reporting, and stale-result protection.
