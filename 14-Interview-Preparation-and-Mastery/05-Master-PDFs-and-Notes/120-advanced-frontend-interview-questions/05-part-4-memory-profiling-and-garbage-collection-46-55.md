# **Part 4: Memory, profiling and garbage collection (46–55)**

## **46. How do you identify whether a performance issue is CPU-bound or memory-bound?**

**CPU-bound symptoms:**

- High CPU usage.
- Long JavaScript tasks.
- Slow calculations.
- Expensive rendering.
- High scripting time.
- Dropped frames.

**Memory-bound symptoms:**

- Increasing heap usage.
- Frequent garbage collection.
- Memory pressure.
- Growing retained objects.
- Possible tab crashes.
- Increasing memory after repeated route changes.

**Debugging tools:**

| Tool                 | What to inspect                          |
| -------------------- | ---------------------------------------- |
| Performance panel    | CPU and execution time                   |
| Memory panel         | Heap snapshots                           |
| Performance monitor  | JS heap, DOM nodes, listeners            |
| React Profiler       | Component render cost                    |
| `performance.memory` | Non-standard Chromium memory information |

Example:

```javascript
console.log(performance.memory);
```

This property is Chromium-specific and isn't a general cross-browser API.

**Senior takeaway:** A slow application can be CPU-bound, memory-bound or both. Profile before choosing an optimization.

## **47. Explain memory snapshots in Chrome DevTools.**

A heap snapshot captures information about objects reachable in the JavaScript heap at a particular point in time.

**Typical debugging process:**

1. Open DevTools → Memory.
2. Take a baseline snapshot.
3. Perform a user action, such as opening a modal.
4. Close the modal.
5. Repeat several times.
6. Take another snapshot.
7. Compare snapshots.
8. Investigate objects that remain unexpectedly retained.

Look for:

- Detached DOM nodes.
- Growing arrays and Maps.
- Event listeners.
- Closures.
- Component instances.
- Large cached objects.

Use the retaining path to understand why an object is still reachable.

A heap snapshot doesn't show every type of browser memory, such as all GPU or native allocations.

## **48. What is retained size vs shallow size in heap analysis?**

**Shallow size:** Memory directly occupied by an object.

**Retained size:** Memory that could become reclaimable if that object and objects exclusively retained through it were no longer reachable.

Example:

```javascript
const dashboardCache = {
  users: largeUsersArray,
  reports: largeReportsArray,
};
```

The `dashboardCache` object itself may have a small shallow size.

But it can retain much larger arrays.

Conceptually:

```plaintext
dashboardCache
   |
   +-- users
   |    +-- thousands of records
   |
   +-- reports
        +-- thousands of records
```

When analyzing memory, retained size is often more useful for locating objects responsible for large memory retention.

## **49. How would you debug increasing RAM usage after route changes?**

Imagine navigating between Dashboard, Reports and Transactions repeatedly.

Memory grows each time.

Potential causes:

- WebSocket subscriptions not removed.
- Event listeners not removed.
- Timers continuing after unmount.
- Large caches retaining old data.
- Detached DOM nodes.
- Pending requests retaining closures.
- Global references to component data.

**React cleanup example:**

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function loadData() {
    try {
      const response = await fetch("/api/data", {
        signal: controller.signal,
      });

      const data = await response.json();

      setData(data);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  }

  loadData();

  return () => {
    controller.abort();
  };
}, []);
```

**Investigation:**

1. Record baseline memory.
2. Navigate repeatedly.
3. Compare heap snapshots.
4. Inspect detached DOM nodes.
5. Inspect listener counts.
6. Review retaining paths.
7. Fix and repeat the experiment.

Don't assume every heap increase is a leak. Garbage collection may not have occurred yet.

## **50. Explain garbage collection pauses in frontend apps.**

JavaScript engines automatically reclaim memory from objects that are no longer reachable.

V8 uses generational garbage collection and other techniques to manage memory.

A simplified model:

- Young generation: short-lived objects.
- Old generation: objects that survive longer.
- Minor collection: reclaims young-generation objects.
- Major collection: handles broader heap reclamation.

Garbage collection can require CPU time and sometimes pause JavaScript execution.

**Example of allocation pressure:**

```javascript
function processData(items) {
  return items.map((item) => ({
    ...item,
    label: `${item.name} - ${item.id}`,
  }));
}
```

Repeatedly creating huge temporary objects can increase allocation and GC pressure.

**Optimization:**

- Avoid unnecessary allocations in hot paths.
- Bound caches.
- Release references when no longer needed.
- Reuse data structures only when it improves measured performance.
- Avoid premature object pooling.

**Important:** Modern garbage collectors are sophisticated. Don't assume every allocation is harmful.

## **51. Why do closures sometimes accidentally retain huge objects?**

A closure can retain references to variables from its lexical environment.

Example:

```javascript
function createHandler() {
  const largeData = new Array(1000000).fill("data");

  return function handleClick() {
    console.log(largeData.length);
  };
}

const handler = createHandler();
```

As long as `handler` needs `largeData`, the data remains reachable.

A closure doesn't necessarily retain every local variable in a simplistic way; engines can optimize unused variables. But references actually needed by a closure can keep large objects alive.

**Fix:** Avoid unnecessarily capturing large data.

```javascript
function createHandler(length) {
  return function handleClick() {
    console.log(length);
  };
}
```

Instead of retaining an entire dataset, retain only the information the callback needs.

## **52. How can event listeners create memory leaks?**

Example:

```javascript
const element = document.getElementById("button");

function handleClick() {
  console.log("Clicked");
}

element.addEventListener("click", handleClick);
```

If an element is removed but references and listeners remain, related objects may stay reachable.

**Cleanup:**

```javascript
element.removeEventListener("click", handleClick);
```

React example:

```javascript
useEffect(() => {
  function handleResize() {
    console.log(window.innerWidth);
  }

  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize);
  };
}, []);
```

You can also use an AbortController for listeners that support its signal option.

**Senior takeaway:** Listener cleanup is especially important for global targets such as `window`, `document`, WebSockets and shared event buses.

## **53. Explain how timers can retain memory unexpectedly.**

Example:

```javascript
function startTimer() {
  const largeData = new Array(1000000).fill("data");

  return setInterval(() => {
    console.log(largeData.length);
  }, 1000);
}

const timerId = startTimer();
```

The timer callback closes over `largeData`.

As long as the interval is active, that reference may remain reachable.

**Cleanup:**

```javascript
clearInterval(timerId);
```

In React:

```javascript
useEffect(() => {
  const id = setInterval(() => {
    // Timer work
  }, 1000);

  return () => clearInterval(id);
}, []);
```

Also investigate:

- Timeouts that are never cleared.
- Repeated intervals after route changes.
- Timers created inside event handlers.
- Recursive scheduling that never terminates.

## **54. How would you debug a React app freezing after 30 minutes?**

This is a production investigation, not a reason to immediately rewrite components.

Possible causes:

- Memory leak.
- Unbounded cache.
- WebSocket event accumulation.
- Excessive polling.
- Increasing DOM size.
- Repeated subscriptions.
- Microtask starvation.
- Expensive periodic calculations.
- Frequent garbage collection.

**Step-by-step investigation:**

1. Reproduce the issue over time.
2. Record CPU and memory metrics.
3. Monitor DOM node count.
4. Monitor listener and subscription counts.
5. Take heap snapshots at intervals.
6. Record Performance traces near the freeze.
7. Inspect WebSocket and timer lifecycle.
8. Check whether the problem worsens with each route change.
9. Fix the suspected cause.
10. Run a long-duration regression test.

A useful production metric set:

```javascript
{
  (heapUsed,
    heapTotal,
    domNodeCount,
    listenerCount,
    websocketMessagesPerSecond,
    longTaskCount,
    interactionLatency);
}
```

Not every value is available through standard browser APIs. Use supported instrumentation and avoid collecting sensitive user data.

## **55. Explain flame charts in the Performance panel.**

A flame chart shows recorded activity over time.

It helps identify which functions occupy the main thread.

Example:

```plaintext
Main
 |
 +-- click handler
      |
      +-- filterTransactions
      |     |
      |     +-- normalizeData
      |
      +-- renderDashboard
            |
            +-- calculateChart
```

The horizontal axis represents time.

The nesting shows call relationships.

Common areas to inspect:

- Scripting.
- Rendering.
- Painting.
- Layout.
- Garbage collection.
- Event handling.
- Long tasks.

**How to use it:**

1. Record a slow interaction.
2. Find the long task.
3. Expand its call stack.
4. Identify expensive functions.
5. Determine whether time is spent in application code or browser work.
6. Optimize the largest contributor first.

A flame chart shows where time was spent, not automatically why the code was written that way.

