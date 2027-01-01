# Scheduler Yield

One 200 ms JavaScript task means a click has to wait up to 200 ms.
The browser runs your code, handles input and updates the screen on one main thread.

One task at a time.

Any task over 50 ms counts as a long task.
The fix isn’t doing less work.

It’s splitting the work into chunks and calling await scheduler.yield() between them.

Each yield gives the browser a chance to handle the click before your code continues.
Why not setTimeout?

It sends the rest of your work to the back of the queue.

scheduler.yield() puts it ahead of other tasks of the same priority.
It’s in Chrome, Edge and Firefox.

Safari doesn’t support it yet, so keep a setTimeout fallback.

Have you had to break up a long task in your own app?

[text](1792996593703.pdf)

### Core Takeaways: Main-Thread Yielding & `scheduler.yield()`

* **The Single Main-Thread Bottleneck:** JavaScript execution, user input handling (e.g., clicks), and screen renders all share a single main thread running one task at a time.

* **Long Tasks Block the UI:** Any task exceeding **50 ms** qualifies as a "long task". If a 200 ms task runs and a user clicks at 20 ms, the event handler is blocked for at least 180 ms, leaving the UI completely unresponsive until the full task finishes.

* **Chunking via `scheduler.yield()`:** Breaking a long task into smaller chunks (e.g., five 40 ms chunks) and awaiting `scheduler.yield()` between them pauses JavaScript execution just long enough for the browser to process queued interactions (such as handling the click at ~40 ms) before resuming.

* **Responsiveness vs. Total Completion Time:** Yielding does not reduce total computational workload (e.g., 200 ms of work still takes 200 ms). Because yielding allows intermediate tasks and rendering cycles to interleave, the overall execution time may finish slightly later, trading total turnaround time for immediate user responsiveness.

* **`scheduler.yield()` vs. `setTimeout(fn, 0)`:**
* `setTimeout` queues continuations at the very back of the macrotask queue behind all other pending tasks, causing excessive delay.

* `scheduler.yield()` preserves task continuity by placing the continuation ahead of other tasks of the same priority, resuming your work much sooner once high-priority browser events clear.

---

### Fallback Implementation Pattern

To safely adopt main-thread yielding across environments while maintaining high-priority continuation where supported:

```typescript
export const yieldToMain = (): Promise<void> => {
  if ("scheduler" in globalThis && typeof globalThis.scheduler?.yield === "function") {
    return globalThis.scheduler.yield();
  }
  // Fallback to macrotask queue for non-supporting browsers
  return new Promise((resolve) => setTimeout(resolve, 0));
};

// Usage Example: Processing large datasets without freezing INP
async function processLargeDataset<T>(items: T[], processItem: (item: T) => void) {
  const CHUNK_SIZE = 50;

  for (let i = 0; i < items.length; i++) {
    processItem(items[i]);

    // Yield control periodically to let the browser process user input and render
    if ((i + 1) % CHUNK_SIZE === 0) {
      await yieldToMain();
    }
  }
}

```
