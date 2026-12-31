# **How would you design a concurrency limiter for async tasks in JavaScript?**

A **concurrency limiter** controls how many asynchronous tasks can execute simultaneously.

For example, suppose you have 100 API requests to execute, but you don't want to send all 100 requests at once. You want to allow only 5 requests to run concurrently.

A concurrency limiter ensures that:

- Maximum 5 tasks run simultaneously.
- When one task completes, the next task starts.
- All tasks are eventually executed.
- Results are returned in the original input order.

## **1. Real-world scenario**

Imagine a React application displaying a list of 100 users. You need to fetch additional profile details for every user.

Instead of making 100 API calls simultaneously, limit the number of concurrent requests to 5.

**Concurrency limit: 3**

Running simultaneously

Maximum 3 tasks

**Task 1**

Running

**Task 2**

Running

**Task 3**

Running

When one task completes

**Task 4 starts automatically**

The concurrency limit remains 3

## **2. Implement a concurrency limiter**

We can implement this using a worker-pool pattern with `Promise.all()`.

```javascript
async function asyncPool(limit, tasks) {
  const results = [];
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < tasks.length) {
      const currentIndex = nextIndex++;

      results[currentIndex] = await tasks[currentIndex]();
    }
  }

  const workers = Array.from(
    { length: Math.min(limit, tasks.length) },
    () => worker()
  );

  await Promise.all(workers);

  return results;
}
```

## **3. How does it work?**

Let's understand the important parts.

**Step 1: Create a shared task index**

```javascript
let nextIndex = 0;
```

It tracks which task should execute next.

**Step 2: Create a worker function**

```javascript
async function worker() {
  while (nextIndex < tasks.length) {
    const currentIndex = nextIndex++;

    results[currentIndex] = await tasks[currentIndex]();
  }
}
```

Each worker:

1. Checks whether tasks are remaining.
2. Takes the next task.
3. Executes and waits for it.
4. Picks another task after completion.

**Step 3: Create a fixed number of workers**

```javascript
const workers = Array.from(
  { length: Math.min(limit, tasks.length) },
  () => worker()
);
```

If the concurrency limit is 3, only 3 workers are created.

**Step 4: Wait for all workers**

```javascript
await Promise.all(workers);
```

This waits until all workers finish.

## **4. Practical example**

```javascript
const tasks = Array.from({ length: 10 }, (_, i) => {
  return async () => {
    console.log(`Started Task ${i + 1}`);

    await new Promise(resolve =>
      setTimeout(resolve, 2000)
    );

    console.log(`Completed Task ${i + 1}`);

    return `Result ${i + 1}`;
  };
});

asyncPool(3, tasks).then(results => {
  console.log("All tasks completed:", results);
});
```

**Expected behavior:**

- First, Tasks 1, 2 and 3 start.
- When one finishes, the next available task starts.
- At no point do more than 3 tasks run simultaneously.
- Finally, all 10 results are returned in input order.

## **5. Important interview concepts**

| Concept       | Meaning                                                          |
| ------------- | ---------------------------------------------------------------- |
| Concurrency   | Number of tasks executing at the same time                       |
| Parallelism   | Tasks executing simultaneously on different processing resources |
| Promise.all   | Waits for all promises; rejects when one rejects                 |
| Worker pool   | Fixed number of workers processing tasks                         |
| Queue         | Stores tasks waiting for execution                               |
| Rate limiting | Controls how frequently tasks can start                          |

**Concurrency vs rate limiting:**

- Concurrency limit: Maximum 5 requests running at the same time.
- Rate limit: Maximum 5 requests started per second.

These solve different problems.

## **6. Important production considerations**

The basic implementation above has a few limitations:

1. **Error handling:** If one task rejects, `Promise.all()` rejects, although other workers may continue running. Use `Promise.allSettled()` or catch errors inside each worker if you want every task to finish.
2. **Cancellation:** Support `AbortController` if tasks need to be cancelled.
3. **Validation:** Ensure the concurrency limit is a positive integer.
4. **Retries:** Implement controlled retries for temporary API failures.
5. **Memory:** For very large task collections, consider a streaming queue instead of storing all tasks and results in memory.

## **7. Interview-ready answer**

"I would implement a concurrency limiter using a worker pool. I would maintain a shared task index and create a fixed number of asynchronous workers based on the concurrency limit. Each worker picks the next available task, awaits its completion, and then picks another task. I would use Promise.all to wait for all workers to finish. For production, I would also handle errors, cancellation, retries and memory management."

## **8. Test your understanding**

**1. If there are 20 tasks and concurrency limit is 4, how many workers execute?**

20

4

5

1

**Incorrect**

Four workers execute tasks, each picking up another task when it finishes.

**2. What happens when one worker finishes its current task?**

All workers stop

The next available task starts

All tasks restart

The queue is deleted

**Correct**

The worker picks up the next available task.

**3. Does Promise.all itself limit concurrency?**

Yes

No

**Correct**

Promise.all only aggregates promises. A worker pool or queue is needed to control concurrency.

**4. What does a rate limiter control?**

Maximum tasks running simultaneously

How frequently tasks can start

Task result order

**Incorrect**

Rate limiting controls the frequency at which tasks are started.

**Your score: 2/4**

Try again
