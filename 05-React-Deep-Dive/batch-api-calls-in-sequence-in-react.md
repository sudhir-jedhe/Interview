***batch-api-calls-in-sequence-in-react.md***

// You are given an info-graphic component where you have to batch call APIs in sequence. Let’s say you have 20 APIs to call, batch call 5 APIs together, and the next 5 after the previous one is done, and so on. The first call will take after a delay of 5 seconds and once all the APIs are executed, reset and start from the beginning.

// Example

Example
Input:
// API calls
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]

// [1, 2, 3, 4, 5] // first call after 5 seconds
// [6, 7, 8, 9, 10] // second call
// [11, 12, 13, 14, 15] // third call
// [16, 17, 18, 19, 20] // fourth call
Copy
// We will use a dummy promise that will resolve after 1 second to mimic the API call.

// Then break the array of promises in chunk of 5.
// Use a state to track the indexes of these subarrays, inside the useEffect hook, check if the current index is first then make the call after the 5 seconds, and once all APIs are executed update the state and increment the index. If the index is greater than the subarray size then reset it.
// After the index will update useEffect hook will be invoked and the subsequent calls will be made, thus all the APIs will be executed recursively.
// To make the API calls we will use a helper function that will execute all the promises in parallel and increment the index after the operation.

```js
import { useState, useEffect } from "react";

// helper function to create promise task
// that resolves randomly after some time
const asyncTask = function (i) {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve(`Completing ${i}`), 1000);
  });
};

// helper function to create sub arrays of given size
const chop = (arr, size = arr.length) => {
  //temp array
  const temp = [...arr];

  //output
  const output = [];
  let i = 0;

  //iterate the array
  while (i < temp.length) {
    //slice the sub-array of given size
    //and push them in output array
    output.push(temp.slice(i, i + size));
    i = i + size;
  }

  return output;
};

const Example = () => {
  // array of promises
  // 20
  const promises = [
    asyncTask(1),
    asyncTask(2),
    asyncTask(3),
    asyncTask(4),
    asyncTask(5),
    asyncTask(6),
    asyncTask(7),
    asyncTask(8),
    asyncTask(9),
    asyncTask(10),
    asyncTask(11),
    asyncTask(12),
    asyncTask(13),
    asyncTask(14),
    asyncTask(15),
    asyncTask(16),
    asyncTask(17),
    asyncTask(18),
    asyncTask(19),
    asyncTask(20),
  ];

  // sub array of promises of size 5
  // 4 sub arrays in total
  const subArrays = chop(promises, 5);

  // to track the indexes of subarrays
  const [index, setIndex] = useState(0);

  // helper function to perform the asyncoperations
  const asyncOperations = async (promises) => {
    try {
      // execute all the promises of sub-array togther
      const resp = await Promise.all(promises);

      // print the output of the current sub array
      console.log(index, resp);
    } catch (e) {
      console.log(e);
    } finally {
      // update the index after the operation
      setIndex(index < subArrays.length - 1 ? index + 1 : 0);
    }
  };

  useEffect(() => {
    // run first promise after 5 second
    if (index === 0) {
      setTimeout(() => {
        asyncOperations(subArrays[index]);
      }, 5000);
    }
    // and the remaining promises after the previous one is done
    else {
      asyncOperations(subArrays[index]);
    }
  }, [index]);

  return <></>;
};

export default Example;

// each after 5 seconds
0(5)[
  ("Completing 1",
  "Completing 2",
  "Completing 3",
  "Completing 4",
  "Completing 5")
];
1(5)[
  ("Completing 6",
  "Completing 7",
  "Completing 8",
  "Completing 9",
  "Completing 10")
];
2(5)[
  ("Completing 11",
  "Completing 12",
  "Completing 13",
  "Completing 14",
  "Completing 15")
];
3(5)[
  ("Completing 16",
  "Completing 17",
  "Completing 18",
  "Completing 19",
  "Completing 20")
];
```

****************

This is a good Senior React machine-coding question. It tests **batch processing, Promise.all, sequential execution, timers, useEffect cleanup, and asynchronous lifecycle management**.

Your approach is conceptually correct, but the implementation has several important bugs.

# **1. Problems in your current implementation**

| Problem                        | Explanation                                                                             |
| ------------------------------ | --------------------------------------------------------------------------------------- |
| Promises created during render | `asyncTask()` executes immediately, so all 20 timers start before batching begins.      |
| First batch delay              | The 5-second timer is not cleaned up when the component unmounts.                       |
| Stale closure                  | `asyncOperations` captures the current `index` and `subArrays`.                         |
| Missing effect cleanup         | Old asynchronous operations may continue after unmounting.                              |
| Strict Mode                    | React development Strict Mode can expose duplicate effect execution.                    |
| No cancellation                | Pending API requests continue even if the component is no longer needed.                |
| Error handling                 | `Promise.all` rejects when one task rejects, although the other tasks continue running. |

**Most important bug:**

```javascript
const promises = [
  asyncTask(1),
  asyncTask(2),
  // ...
];
```

This does not create promises that execute when their batch is selected.

It creates and starts all 20 asynchronous tasks immediately.

Instead, create functions that return promises when invoked.

# **2. Correct implementation — sequential batches of five**

This implementation provides:

- First batch starts after five seconds.
- Five API calls execute concurrently.
- Next batch starts only after the previous batch finishes.
- After all four batches finish, processing starts again.
- Timers are cleaned up.
- Requests can be cancelled on unmount.
- React Strict Mode is handled through effect cleanup.

```javascript

import React, { useEffect, useState } from "react";

// Simulated API request
const asyncTask = (id, signal) => {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      resolve(`Completed ${id}`);
    }, 1000);

    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(new DOMException("Aborted", "AbortError"));
      },
      { once: true }
    );

    if (signal?.aborted) {
      clearTimeout(timer);
      reject(new DOMException("Aborted", "AbortError"));
    }
  });
};

// Create batches
const chop = (arr, size) => {
  const result = [];

  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }

  return result;
};

const Example = () => {
  const [results, setResults] = useState([]);
  const [batchIndex, setBatchIndex] = useState(0);
  const [status, setStatus] = useState("Waiting");

  const apiIds = Array.from(
    { length: 20 },
    (_, index) => index + 1
  );

  const batches = chop(apiIds, 5);

  useEffect(() => {
    const controller = new AbortController();
    let timer;

    const executeBatch = async () => {
      try {
        setStatus(`Processing batch ${batchIndex + 1}`);

        const currentBatch = batches[batchIndex];

        const response = await Promise.all(
          currentBatch.map((id) =>
            asyncTask(id, controller.signal)
          )
        );

        if (controller.signal.aborted) return;

        setResults((prev) => [...prev, ...response]);

        if (batchIndex === batches.length - 1) {
          // All batches completed. Reset for next cycle.
          setStatus("Cycle completed. Restarting...");
          setBatchIndex(0);
        } else {
          setBatchIndex((prev) => prev + 1);
        }
      } catch (error) {
        if (error.name === "AbortError") return;

        console.error("Batch failed:", error);
        setStatus("Batch failed");
      }
    };

    // Initial delay only.
    if (batchIndex === 0) {
      timer = setTimeout(executeBatch, 5000);
    } else {
      executeBatch();
    }

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [batchIndex]);

  return (
    <div>
      <h3>Sequential API Batch Processing</h3>

      <p>Status: {status}</p>

      <p>Current batch: {batchIndex + 1}</p>

      <ul>
        {results.map((result, index) => (
          <li key={index}>{result}</li>
        ))}
      </ul>
    </div>
  );
};

export default Example;

```

**One important limitation of this example:** It resets the batch index but retains previous results. Also, the final batch's completion causes the next cycle to wait another five seconds, which matches the interpretation that every new cycle starts with a five-second delay.

# **3. Expected execution sequence**

## **Batch execution timeline**

1. **Initial delay**

   5-second wait

   No API calls execute during this period.
2. **Batch 1**

   Parallel execution

   `1, 2, 3, 4, 5`

   All five execute concurrently.
3. **Batch 2**

   `6, 7, 8, 9, 10`

   Starts after batch 1 completes.
4. **Batch 3**

   `11, 12, 13, 14, 15`

   Starts after batch 2 completes.
5. **Batch 4**

   `16, 17, 18, 19, 20`

   Starts after batch 3 completes.
6. **Reset**

   Repeat cycle

   Return to batch 1 after another five-second delay.

# **4. Understand the execution timing**

Assuming each API call takes exactly one second:

| Operation         | Approximate time |
| ----------------- | ---------------- |
| Initial delay     | 5 seconds        |
| Batch 1           | 1 second         |
| Batch 2           | 1 second         |
| Batch 3           | 1 second         |
| Batch 4           | 1 second         |
| Total first cycle | 9 seconds        |

The batches execute sequentially, but requests inside each batch execute concurrently.

\\[ T\_{cycle}=T\_{initial}+\sum\_{i=1}^{4}T\_{batch_i} \\]

If all requests in a batch take one second, the first cycle takes approximately nine seconds.

# **5. Senior-level improvements and edge cases**

There are some important architectural decisions an interviewer may ask about.

**A. What if one API fails?**

Your current `Promise.all()` rejects immediately when one request rejects.

Alternative:

```javascript
const response = await Promise.allSettled(
  currentBatch.map((id) =>
    asyncTask(id, controller.signal)
  )
);
```

This allows you to inspect every result and decide whether to continue, retry, or stop.

**B. What if one API takes 30 seconds?**

The next batch waits until that API settles.

Possible solutions:

- Request timeout.
- Retry with exponential backoff.
- Maximum batch execution time.
- Explicit failure policy.

**C. What if the component unmounts?**

Cancel outstanding requests with `AbortController`.

For actual HTTP requests:

```javascript
const response = await fetch(`/api/data/${id}`, {
  signal: controller.signal
});
```

**D. What if the browser tab becomes inactive?**

Timers can be throttled in background tabs. Do not rely on `setTimeout` for precise scheduling. For strict scheduling, use server-side orchestration.

**E. What if multiple users need the same processing?**

Do not make React responsible for durable batch processing. Use a backend job queue such as BullMQ with Redis, worker concurrency controls, retries, and job persistence.

# **6. Senior React interview questions**

**Interview practice**

7/8 revealed

**Q1. Why should we create API functions instead of promises during component rendering?**

Creating promises can immediately start asynchronous operations during render. React may render more than once. Creating functions allows us to start each request only when its batch is selected.

**Q2. Why use Promise.all inside each batch?**

It runs the five requests concurrently and waits until all five fulfill before proceeding to the next batch.

**Q3. What is the difference between Promise.all and Promise.allSettled?**

Promise.all rejects when one input rejects. Promise.allSettled waits for every input to settle and provides each individual outcome.

**Q4. Why is AbortController needed in useEffect?**

It allows pending fetch operations to be cancelled during cleanup, such as when the component unmounts or the effect reruns.

**Q5. Does Promise.all cancel the other requests when one fails?**

No. It rejects the aggregate promise, but the other operations continue unless explicitly cancelled.

**Q6. How would you prevent duplicate API execution in React Strict Mode?**

Use effect cleanup and cancellation for client requests. For consequential server operations, also use backend idempotency keys because client-side cleanup cannot guarantee exactly-once execution.

**Q7. How would you process 1,000 APIs in batches of 10?**

Generate batches lazily or iterate over slices, execute each batch with Promise.all or Promise.allSettled, and await completion before advancing. Avoid creating all requests upfront.

**Q8. Would you implement recurring batch processing in React or Node.js?**

Reveal answer

**Final interview takeaway:**

- `Promise.all()` = parallel execution inside a batch.
- `await` = sequential execution between batches.
- `setTimeout()` = initial scheduling delay.
- `AbortController` = cancellation.
- `useEffect` cleanup = lifecycle management.
- Backend job queues = reliable production batch processing.

The most important distinction is **parallel within a batch, sequential between batches, and controlled repetition across cycles.**
