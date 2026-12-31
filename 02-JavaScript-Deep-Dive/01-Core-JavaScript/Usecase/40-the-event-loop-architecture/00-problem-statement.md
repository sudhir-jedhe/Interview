# The Event Loop Architecture

A long Promise chain makes the page unresponsive, even though Promises are asynchronous. Why can this happen?

Promises are asynchronous, but **asynchronous does not mean multi-threaded or non-blocking**.

In JavaScript, Promises run on the **Microtask Queue**, which has a fundamental property: **the browser will not render, process layout updates, or handle user inputs (clicks, scrolls) until the entire Microtask Queue is completely empty.**

A long or recursively chaining Promise sequence can completely lock up the browser UI thread.

---

### The Event Loop Architecture

The JavaScript event loop prioritizes tasks in a strict order:

```text
  ┌────────────────────────────────────────────────────────┐
  │                   1. Execute Macrotask                 │
  │            (e.g., event handler, setTimeout)           │
  └───────────────────────────┬────────────────────────────┘
                              │
                              ▼
  ┌────────────────────────────────────────────────────────┐
  │            2. Process ALL Microtasks                   │
  │     (Promises, process.nextTick, queueMicrotask)      │
  │  ──► [Loop until the Microtask Queue is EMPTY!] ◄──   │
  └───────────────────────────┬────────────────────────────┘
                              │
                              ▼
  ┌────────────────────────────────────────────────────────┐
  │                 3. Render / UI Update                  │
  │             (Recalculate Style, Layout, Paint)         │
  └────────────────────────────────────────────────────────┘

```

1. A single **Macrotask** executes.
2. The browser drains the **entire Microtask Queue**. If resolving a Promise immediately schedules *another* Promise, that new microtask is appended to the queue and executed in the **same event loop tick**.
3. Only after the Microtask Queue is 0 items long does the browser proceed to step 3 (UI Rendering and user interaction).

If your Promise chain constantly creates new microtasks without yielding, the browser enters a state of **Microtask Starvation**. The main thread remains at Step 2 indefinitely, freezing the page.

---

### Code Example: Blocking vs Non-Blocking

#### ❌ Unresponsive: Infinite/Long Promise Chain

Even though `.then()` is asynchronous, it queues microtasks continuously. The rendering engine never gets control.

```javascript
function heavyPromiseTask(count) {
  if (count <= 0) return;

  // CPU-heavy operation inside microtask
  doHeavyComputation();

  // Immediately queues another microtask
  Promise.resolve().then(() => heavyPromiseTask(count - 1));
}

// Freezes the UI completely until all 100,000 iterations finish!
heavyPromiseTask(100000);
```

---

### How to Fix It: Yielding Control Back to the Main Thread

To make a long background task responsive, you must periodically break out of the Microtask Queue into the **Macrotask Queue** or use `scheduler.yield()`. This gives the browser a frame gap to process user input and render updates.

