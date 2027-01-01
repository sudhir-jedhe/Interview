# Method 3: Programmatic Heap Tracking in Automated Tests (performance.memory)

### Method 3: Programmatic Heap Tracking in Automated Tests (`performance.memory`)

For continuous tracking during automated End-to-End (E2E) testing or user session telemetry, Chromium exposes the non-standard **`performance.memory`** API (available in Chrome, Edge, and Node/Electron):

```javascript
// Function to log live heap stats during session testing
function getMemoryUsage() {
  if (performance.memory) {
    const { usedJSHeapSize, totalJSHeapSize, jsHeapSizeLimit } =
      performance.memory;
    return {
      usedMB: (usedJSHeapSize / (1024 * 1024)).toFixed(2),
      totalMB: (totalJSHeapSize / (1024 * 1024)).toFixed(2),
      limitMB: (jsHeapSizeLimit / (1024 * 1024)).toFixed(2),
    };
  }
  return null;
}

// Example: Log heap usage after repeated UI operations
console.log("Heap status:", getMemoryUsage());
```

> **Note:** Chrome imposes security precision limits on `performance.memory` to prevent timing attacks. To enable high-precision memory telemetry during local testing, launch Chrome with the CLI flag:
>
> ```bash
> chrome --enable-precise-memory-info
>
> ```

---

### Diagnostic Summary Table

| Goal                                                   | Best Tool                            | Key Indicator                                          |
| ------------------------------------------------------ | ------------------------------------ | ------------------------------------------------------ |
| **Real-time visual monitoring while interacting**      | **Performance Monitor**              | Live upward trend in JS Heap Size / DOM Node count     |
| **Correlating heap spikes with specific JS functions** | **Performance Panel (Memory Track)** | Step-up baseline in the JS Heap line chart             |
| **Automated E2E leak checks (Cypress/Playwright)**     | **`performance.memory` API**         | `usedJSHeapSize` threshold assertions after test loops |

What are the specific memory leak patterns in React applications (useEffect cleanup, ref leaks, unmounted component updates) and how do you fix them?

Memory leaks in React applications occur when objects or references created during a component's lifecycle remain in memory after the component unmounts or re-renders. This prevents the browser’s Garbage Collector (GC) from reclaiming that memory.

Here are the three primary memory leak patterns in React, why they happen, and how to fix them.

---

## Pattern 1: Missing or Incomplete `useEffect` Cleanup

When an effect creates subscriptions, global event listeners, intervals, or ongoing asynchronous tasks without unwinding them upon unmount or re-render, the browser keeps the references active in memory.

### 1. Timers & Intervals

**The Bug:** An interval runs every second, holding references to state or variables within its closure. Unmounting the component leaves the timer running indefinitely in the background.

```js
// ❌ BAD: Interval continues running in memory after unmount
useEffect(() => {
  setInterval(() => {
    console.log("Fetching update...");
  }, 1000);
}, []);
```

**The Fix:** Return a cleanup function that calls `clearInterval` or `clearTimeout`.

```js
// ✅ GOOD: Interval is properly cleared on unmount/re-render
useEffect(() => {
  const timerId = setInterval(() => {
    console.log("Fetching update...");
  }, 1000);

  return () => clearInterval(timerId); // Memory released
}, []);
```

---

### 2. Event Listeners & Subscriptions

**The Bug:** Attaching listeners to global targets (`window`, `document`, or RxJS observables) retains a closure reference to the component's scope.

```js
// ❌ BAD: Adds a new listener every time effect runs, never removes old ones
useEffect(() => {
  const handleResize = () => setWidth(window.innerWidth);
  window.addEventListener("resize", handleResize);
}, []);
```

**The Fix:** Remove the exact same event listener callback during cleanup.

```js
// ✅ GOOD: Removes listener on unmount or dependency change
useEffect(() => {
  const handleResize = () => setWidth(window.innerWidth);
  window.addEventListener("resize", handleResize);

  return () => window.removeEventListener("resize", handleResize);
}, []);
```

---

## Pattern 2: Reference Leaks via `useRef` and DOM Nodes

Unlike `useState`, mutating a `useRef` object does **not** trigger a re-render, and React does not automatically garbage-collect objects attached to `.current` unless explicit references are removed or the ref itself goes out of scope.

### 1. Retaining Dead DOM Nodes / Large Objects in `useRef`

**The Bug:** Attaching non-React DOM nodes, large data structures, or third-party library instances (like Chart.js, Mapbox, or D3) to a `ref` and failing to call their `.destroy()` / `.cleanup()` methods before setting `.current` to `null`.

```js
// ❌ BAD: Chart instance maintains internal DOM nodes and listeners
const chartRef = (useRef < Chart) | (null > null);

useEffect(() => {
  if (canvasRef.current) {
    chartRef.current = new Chart(canvasRef.current, {
      /* options */
    });
  }
  // Missing cleanup: Chart instance stays alive in memory
}, []);
```

**The Fix:** Explicitly destroy instances and reset `.current` to `null` in the effect cleanup.

```js
// ✅ GOOD: Destroys instance and detaches references
const chartRef = (useRef < Chart) | (null > null);

useEffect(() => {
  if (canvasRef.current) {
    chartRef.current = new Chart(canvasRef.current, {
      /* options */
    });
  }

  return () => {
    chartRef.current?.destroy();
    chartRef.current = null; // Free reference for GC
  };
}, []);
```

---

### 2. Retaining DOM Nodes in a Map/Array Ref

**The Bug:** Storing dynamically generated DOM element references in an array or map ref without clearing removed elements.

```js
// ❌ BAD: Removed list items remain in the ref object indefinitely
const itemRefs = useRef<Map<number, HTMLDivElement>>(new Map());

return items.map(item => (
  <div key={item.id} ref={el => { if (el) itemRefs.current.set(item.id, el); }} />
));

```

**The Fix:** Ensure elements are cleared when unmounted or re-evaluate ref map keys cleanly.

```js
// ✅ GOOD: Removes reference when element is unmounted
return items.map((item) => (
  <div
    key={item.id}
    ref={(el) => {
      if (el) {
        itemRefs.current.set(item.id, el);
      } else {
        itemRefs.current.delete(item.id); // Clean up detached nodes
      }
    }}
  />
));
```

---

## Pattern 3: Unmounted Component Updates & Pending Async Tasks

While React 18+ removed the famous warning _("Can't perform a React state update on an unmounted component")_, triggering state updates on unmounted components can still lead to memory leaks if pending promises retain closure scopes, callbacks, or heavy payloads.

### 1. Uncancelled Fetch Requests

**The Bug:** An asynchronous request resolves after a component has unmounted, holding the response data and component context in memory during the payload processing.

```js
// ❌ BAD: Fetch completes even if component unmounts mid-request
useEffect(() => {
  fetchData().then((data) => setData(data));
}, []);
```

**The Fix:** Use `AbortController` to cancel in-flight HTTP requests when the component unmounts.

```js
// ✅ GOOD: Cancels HTTP request on unmount
useEffect(() => {
  const controller = new AbortController();

  fetch("/api/data", { signal: controller.signal })
    .then((res) => res.json())
    .then((data) => setData(data))
    .catch((err) => {
      if (err.name !== "AbortError") {
        // Handle actual network errors
      }
    });

  return () => controller.abort(); // Cancels the request
}, []);
```

---

### 2. Async Promises with `isMounted` Flag Fallback

When using async functions or libraries that do not support cancellation (e.g., non-fetch promises), keep track of the component mount status.

```js
// ✅ GOOD: Prevents state updates and processing after unmount
useEffect(() => {
  let isMounted = true;

  asyncTask().then((result) => {
    if (isMounted) {
      setData(result);
    }
  });

  return () => {
    isMounted = false;
  };
}, []);
```

---

## Summary Checklist for Memory Leak Prevention

| Pattern                            | Cause                                                            | Fix                                                                          |
| ---------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **`useEffect` Timers / Listeners** | Active interval or listener retains closure                      | Return cleanup functions (`clearInterval`, `removeEventListener`).           |
| **`useRef` Instances**             | Detached DOM nodes or 3rd-party library instances stay in memory | Call destroy methods and reset `ref.current = null` in cleanup.              |
| **Async Requests**                 | In-flight promises resolve after component unmounts              | Use `AbortController` for fetches, or track mount state with a boolean flag. |

Show me step-by-step instructions on how to use Chrome DevTools Memory tab and Heap Snapshots to detect React memory leaks.

Detecting memory leaks using Chrome DevTools requires a systematic approach to capture the application state **before** and **after** mounting/unmounting the suspected component.

---

## Environment Setup Prerequisites

To avoid false positives while profiling:

1. **Use an Incognito Window:** Prevents Chrome browser extensions from injecting scripts and DOM nodes into your Heap Snapshots.
2. **Run a Production Build (or Disable Strict Mode):** In React 15/16/17/18 dev mode, double-invoked effects or DevTools hooks can keep synthetic references. Profile a production or staging build with source maps enabled.
3. **Open DevTools in a Separate Window:** Docking DevTools in the same tab consumes extra DOM and JS memory.

---

## Step-by-Step Leak Detection Procedure

1. **Open the Memory Panel and Force Garbage Collection:** Establishes a clean baseline heap state.
1. Open Chrome DevTools (`F12` or `Cmd + Option + I` on Mac) and select the **Memory** tab.
1. Click the **Trash Can icon** (Collect Garbage) at the top left of the panel 2–3 times to clear out any unreferenced objects already pending cleanup.
1. Select **Heap snapshot** and click **Take snapshot**.
1. Rename this snapshot to **"1. Baseline"**.

1. **Mount and Interact with the Component:** Exercises the suspected leaky code path.
1. Perform the user action that triggers the component to mount (e.g., open a modal, navigate to a view, or trigger a feature).
1. Interact with the component (scroll, click tabs, fire network requests, trigger event listeners).

1. **Unmount the Component and Force GC:** Reclaims all valid non-leaked component resources.
1. Perform the action that completely unmounts the component (e.g., close the modal, navigate back).
1. Click the **Trash Can icon** 2–3 times again to force Chrome to run Garbage Collection on any legitimate unmounted nodes.
1. Take a second snapshot and label it **"2. After Unmount"**.

1. **Switch to Comparison View:** Filters out objects created before the interaction.
1. Select **Snapshot 2 ("After Unmount")** in the left sidebar.
1. Change the view dropdown at the top from **Summary** to **Comparison**.
1. Set the comparison baseline to **Snapshot 1**.
1. Sort the table by **# Delta** or **Size Delta** in descending order.

---

## How to Analyze the Snapshot & Identify Leaks

Once you are in the **Comparison** view, look for objects that should have been garbage collected after unmounting.

### 1. Find Detached DOM Nodes

When a React component unmounts, its DOM nodes are removed from the main DOM tree. If a JavaScript reference (like a state closure, event listener, or `useRef`) still points to any node, it becomes a **Detached DOM Node**.

- In the class filter search bar at the top, type `Detached`.
- Look for constructors like `Detached HTMLDivElement`, `Detached HTMLButtonElement`, or `Detached Element`.
- **Red Flag:** If `# Delta` is positive, DOM nodes were removed from the UI but remain locked in memory.

```text
Constructor               | # Distance | # Delta | Freed Size | Alloc. Size
----------------------------------------------------------------------------
Detached HTMLDivElement   | 8          | +24     | -1.2 KB    | +3.4 KB  <-- LEAK

```

---

### 2. Search for React Fiber Nodes

React internally tracks unmounted components through Fiber nodes. If an effect cleanup was omitted, the Fiber node will remain reachable.

- Search for `FiberNode` or `Fiber` in the class filter.
- In the **Comparison** view, if the `# Delta` of `FiberNode` is greater than `0` after unmounting, a React component instance is still leaking.

---

### 3. Trace the Retainer Path (Root Cause Analysis)

To find **why** the object is retained in memory:

1. Click on the leaked object (e.g., `Detached HTMLDivElement` or `FiberNode`).
2. Expand the item in the top window to select a specific instance.
3. Look at the lower pane: the **Retainers** tree.
4. Read the Retainers tree from top to bottom (or follow the yellow-highlighted retention path) to trace what is keeping the reference alive.

```text
Object                        | Distance | Retainer Reference
--------------------------------------------------------------------------------
Detached HTMLDivElement       | 8        |
  └── target in EventListener | 7        | context / window.addEventListener
        └── context in closure| 6        | handleResize() in useEffect

```

#### Key Retainer Indicators

- **`context in system / Context`**: Indicates a closure retained inside `useEffect`, `setTimeout`, or `setInterval`.
- **`EventListener`**: Indicates a `window.addEventListener` or document listener wasn't removed with `removeEventListener`.
- **`BoundFunction` / `Callback**`: Indicates an unresolved promise chain (`.then()`) or an uncancelled network request holding scope.

Explain how React 18 strict mode double-invoking effects and concurrent rendering affect component lifecycle and memory management.

React 18 fundamentally changes component lifecycle expectations to support **Concurrent Rendering** features, like offscreen state preservation, transitions, and interruptible rendering.

---

### 1. Concurrent Rendering & Life Cycle Changes

Prior to React 18, rendering was synchronous and uninterruptible: once React started rendering a tree, it ran to completion.

In React 18, **concurrent rendering** allows React to pause, yield, abandon, or restart rendering work based on priority.

- **Interruptible Render Phase:** Render functions can run multiple times for a single UI update if a higher-priority task interrupts the current render.
- **Resilient Component Lifecycle:** Components can no longer assume a strict linear sequence of `Mount → Render → Unmount`. Instead, React can mount a component, immediately unmount it (or put its DOM nodes into an offscreen state), and remount it later while maintaining its previous state.

---

### 2. Strict Mode Double-Invoking Effects

To force developers to write code that safely handles reusable state and interruptible renders, **React 18 Strict Mode (development only)** introduces intentional double-invoking of effects upon initial mount:

1. **Mount:** Setup function runs (`useEffect`).
2. **Simulated Unmount:** Cleanup function runs immediately (`useEffect` return cleanup).
3. **Remount:** Setup function runs again with the same initial state.

#### Why React does this

If an effect is missing a cleanup function (or if the cleanup logic is non-symmetric), the double-invocation surfaces bugs immediately in development.

**Common Broken Pattern vs. Correct Pattern:**

- ❌ **Broken (Non-resilient side-effect):**

```javascript
useEffect(() => {
  // Appends a new listener on every mount without cleanup
  window.addEventListener("resize", handleResize);
}, []);
```

_In Strict Mode:_ Adds two listeners on mount. In production with Offscreen rendering, it leaks listeners every time the UI toggles.

- ✅ **Fixed (Symmetric Setup/Cleanup):**

```javascript
useEffect(() => {
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize); // Cleans up properly
}, []);
```

---

### 3. Impact on Memory Management

#### Preventing Memory Leaks

Memory leaks in React often stem from closures holding references to DOM nodes, state variables, or external resources after a component is discarded.

- **Dangling Subscriptions:** Websockets, event listeners, or timers created in `useEffect` that lack proper cleanup will remain in memory permanently. The Strict Mode double-invocation guarantees that if a cleanup step is missing, duplicate instances (e.g., dual WebSocket connections) immediately break app logic or show up in network logs.
- **Aborted Async Operations:** Fetching data or triggering promises on mount can lead to memory retention if the promise holds component callbacks in its closure. React 18 encourages using `AbortController` in cleanup functions to cancel pending network requests.

```javascript
useEffect(() => {
  const controller = new AbortController();

  fetch("/api/data", { signal: controller.signal })
    .then((res) => res.json())
    .then(setData)
    .catch((err) => {
      if (err.name !== "AbortError") console.error(err);
    });

  return () => controller.abort(); // Prevents memory accumulation and state updates on discarded components
}, []);
```

#### Removal of the "Unmounted Component State Update" Warning

In earlier React versions, setting state on an unmounted component threw a warning (`Can't perform a React state update on an unmounted component`).

React 18 **removed this warning** for two primary reasons:

1. Setting state on an unmounted component does not inherently leak memory unless a closure retains large objects indefinitely.
2. In a concurrent world (and future features like `<Offscreen>`), components may intentionally retain state while temporarily unmounted.

Uncleaned event listeners and subscriptions are one of the most common sources of **memory leaks, duplicate handler executions, and stale-state bugs** in React—especially inside `useEffect`.

Because React mounts, updates, and unmounts components dynamically (and runs `mount → effect → cleanup → effect` on mount in React 18/19 Strict Mode), any external listener you attach **must** have a matching teardown returned from `useEffect`.

---

### **1. The Bug: Missing Cleanup**

Every time the component re-mounts (or when a dependency changes), a brand-new listener is registered on `window` / `document` / a WebSocket / an `EventEmitter`. The old ones stay alive in memory, holding closures over stale state and props.

```js
// ❌ BAD: Attaches a new listener on every mount/dependency change and never removes it
function WindowWidthTracker() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    window.addEventListener("resize", () => {
      setWidth(window.innerWidth);
    });
  }, []);

  return <div>Width: {width}px</div>;
}
```

Even if you added `removeEventListener`, passing an **anonymous inline arrow function** fails because `removeEventListener` compares function **references** (`fn1 !== fn2`).

---

### **2. The Fix: Named Handler + Cleanup Return**

Store the handler in a named reference so `addEventListener` and `removeEventListener` point to the exact same function, and return the cleanup callback from `useEffect`.

```js
// ✅ GOOD: Exact same function reference added and removed on cleanup
function WindowWidthTracker() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <div>Width: {width}px</div>;
}
```

---

### **3. Modern Alternative: `AbortController` for Multiple Listeners**

If an effect attaches **several** DOM listeners at once, passing a shared `signal` from `AbortController` lets you tear all of them down in a single line:

```js
useEffect(() => {
  const controller = new AbortController();
  const { signal } = controller;

  window.addEventListener("resize", handleResize, { signal });
  window.addEventListener("scroll", handleScroll, { signal });
  window.addEventListener("keydown", handleKeyDown, { signal });

  // Removes all three listeners at once
  return () => controller.abort();
}, []);
```

---

### **4. Common Subscription Teardown Patterns**

| **Source**                    | **Setup**                                 | **Required Cleanup**                                                                           |
| ----------------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **DOM Events**                | `el.addEventListener(type, fn)`           | `el.removeEventListener(type, fn)` (or `controller.abort()`)                                   |
| **Timers**                    | `setInterval` / `setTimeout`              | `clearInterval(id)` / `clearTimeout(id)`                                                       |
| **Observers**                 | `ResizeObserver` / `IntersectionObserver` | `observer.disconnect()`                                                                        |
| **WebSockets / EventSource**  | `const ws = new WebSocket(url)`           | `ws.close()`                                                                                   |
| **Pub/Sub / RxJS / Firebase** | `const unsub = store.subscribe(fn)`       | `unsub()` (or `subscription.unsubscribe()`)                                                    |
| **Custom `useEventListener`** | In `react-use-kit`                        | Handled automatically with a `savedHandler` ref so inline callbacks don't cause listener churn |

---

### **5. Why React 18/19 Strict Mode Catches This Early**

In development, `<StrictMode>` intentionally runs your effect setup, immediately runs its **cleanup**, and runs the setup a second time. If your cleanup is missing or broken, you'll see duplicate console logs, double API messages, or firing twice on a single click—catching the leak before it reaches production.

Continuing from event listeners and timers, **detached DOM nodes** and **lingering closures** are the two sneakier memory leaks because they don't necessarily throw errors or fire duplicate callbacks—they just quietly hold large subtrees and objects in RAM so the garbage collector (GC) can never reclaim them.

---

### **3. Detached DOM Nodes**

A DOM node becomes **detached** when it is removed from the document tree, yet a JavaScript variable, global cache, `Map`, or `useRef` still holds a reference to it. Because every DOM node keeps pointers to its parent/children/event listeners, holding _one_ removed child can keep an entire hidden subtree pinned in memory.

#### **Vanilla JavaScript**

```js
// ❌ LEAK: Removing the element from the DOM doesn't clear the JS reference
const cache = {};

function openModal() {
  const modal = document.createElement("div");
  modal.innerHTML = "<ul>" + "<li>Row</li>".repeat(5000) + "</ul>";
  document.body.appendChild(modal);
  cache.activeModal = modal; // Strong reference kept forever
}

function closeModal() {
  document.body.removeChild(cache.activeModal);
  // Detached! Still pinned in memory by cache.activeModal
}

// ✅ FIX: Null out the reference (or use a WeakMap when keying by DOM nodes)
function closeModal() {
  if (!cache.activeModal) return;
  cache.activeModal.remove();
  cache.activeModal = null; // Now eligible for GC
}
```

#### **React**

In React, this usually shows up when a global store, module-level array, or long-lived `useRef` holds onto a conditionally unmounted element—or when a third-party widget (`Chart.js`, `Leaflet`, `Tippy`, etc.) retains the node after unmount.

```js
// ❌ LEAK: Module-level array collects refs to unmounted nodes
const mountedNodes: HTMLElement[] = [];

function TrackedCard() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (ref.current) mountedNodes.push(ref.current);
    // Never removed on unmount!
  }, []);

  return <div ref={ref}>Heavy card content</div>;
}

// ✅ FIX: Clean up the reference on unmount (or use a WeakSet)
const mountedNodes = new WeakSet<HTMLElement>();

function TrackedCard() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    mountedNodes.add(node);
    return () => {
      mountedNodes.delete(node); // Redundant for WeakSet, required for Set/Array
    };
  }, []);

  return <div ref={ref}>Heavy card content</div>;
}

```

---

### **4. Lingering Closures**

In JavaScript, all closures created inside the same outer function **share the same lexical environment**. If a long-lived closure (like a global callback, logger, or cached handler) stays alive, it can keep a large variable in scope **even if that specific closure never references the large variable**.

#### **Vanilla JavaScript**

```js
// ❌ LEAK: `handler` stays alive globally and keeps `hugeBuffer` pinned
let savedHandler: (() => void) | null = null;

function setupFeature() {
  const hugeBuffer = new Uint8Array(50 * 1024 * 1024); // 50 MB

  const helper = () => {
    // References hugeBuffer, sharing setupFeature's lexical scope
    return hugeBuffer.length;
  };

  savedHandler = () => {
    // Even if this doesn't touch hugeBuffer directly, V8 may retain it
    // if another closure in the same scope (helper) keeps the context alive
    console.log('Running handler', helper());
  };
}

// ✅ FIX: Extract only the primitive value you need & clear old references
function setupFeature() {
  const hugeBuffer = new Uint8Array(50 * 1024 * 1024);
  const bufferSize = hugeBuffer.length; // Copy just the number

  // hugeBuffer is now free to be GC'd as soon as setupFeature returns
  savedHandler = () => {
    console.log('Buffer size was:', bufferSize);
  };
}

function teardownFeature() {
  savedHandler = null;
}

```

#### **React**

In React, lingering closures often happen when an async callback, WebSocket listener, or long-lived `useCallback` / `useEffect` captures a huge prop or state array (like a full CSV dataset) that is no longer needed.

```js
// ❌ LEAK: Subscription closes over the full `rows` array unnecessarily
function AnalyticsBanner({ rows }: { rows: Record<string, unknown>[] }) {
  useEffect(() => {
    const onResize = () => {
      // Only needs the count, yet captures the entire `rows` array!
      console.log('Rows visible:', rows.length);
    };

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [rows]);

  return <div>{rows.length} rows loaded</div>;
}

// ✅ FIX: Capture only the primitive derived value (`rowCount`)
function AnalyticsBanner({ rows }: { rows: Record<string, unknown>[] }) {
  const rowCount = rows.length;

  useEffect(() => {
    const onResize = () => {
      console.log('Rows visible:', rowCount);
    };

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [rowCount]);

  return <div>{rowCount} rows loaded</div>;
}

```

---

### **Quick Diagnosis Tip (Chrome DevTools)**

1. Open **Memory → Heap snapshot**, take Snapshot 1.
2. Mount and unmount the suspect component a few times.
3. Force garbage collection (trash-can icon) and take Snapshot 2.
4. Filter by **`Detached`** (for DOM nodes) or compare objects whose count keeps growing between snapshots to trace their **Retainers** path straight back to the closure or array holding them.

In JavaScript / React (V8 engine in Chrome & Node.js), memory is split between two regions: the **Call Stack** and the **Memory Heap**. Here is where each lives, how to inspect it, and how to watch Garbage Collection (GC) in action.

---

### **1. Where Memory Is Stored**

| Region          | What Lives Here                                                                                                                                                       | Lifetime & Speed                                                                                                                                                         |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Call Stack**  | Primitive values (`number`, `string`, `boolean`, `null`, `undefined`, `symbol`, `bigint`), function call frames, and **references (pointers)** to objects in the heap | Very fast, fixed size. Cleared automatically the moment a function returns.                                                                                              |
| **Memory Heap** | Objects, arrays, functions, closures, DOM nodes, class instances, React fiber nodes, and large buffers                                                                | Larger, dynamic size. Cleaned up periodically by the **Garbage Collector (GC)** when unreachable from GC roots (`window`, active stack frames, active timers/listeners). |

> **Why leaks happen:** Removing a DOM node or unmounting a React component does not free its heap memory if a **GC root** (an uncleaned `setInterval`, event listener, closure, or global array) still holds a pointer to it.

---

### **2. How to Check Memory Usage**

#### **A. Chrome DevTools (Frontend / React)**

1. **Memory tab → Heap snapshot:**

- Click **Take snapshot** to capture everything currently on the heap.
- Filter by **`Detached`** to find detached DOM nodes that are still retained in JS memory.
- Open the **Comparison** view between Snapshot 1 (before mounting a component) and Snapshot 2 (after unmounting it) to see which constructors grew and inspect their **Retainers** chain to find what is holding them alive.

1. **Memory tab → Allocation instrumentation on timeline:**

- Click **Start**, interact with your app (mount/unmount modals, trigger fetches), then **Stop**.
- Blue vertical bars that **stay blue** instead of turning gray indicate memory allocated during that interaction that was never garbage collected.

1. **Performance tab (Memory checkbox enabled):**

- Record an interaction with **Memory** checked at the top. You'll see a live timeline graph of **JS Heap**, **Documents**, **Nodes**, and **Listeners**. A steady upward staircase pattern that never drops back down after GC is a classic memory leak signature.

1. **Live monitor (Chrome Task Manager):**

- Press `Shift + Esc` inside Chrome to see real-time **Memory footprint** and **JavaScript memory** per tab (including live vs. total allocated).

#### **B. Programmatically in JavaScript / Node.js**

```js
// In Chrome / Chromium (non-standard, returns bytes)
if (performance.memory) {
  console.log({
    usedMB: (performance.memory.usedJSHeapSize / 1024 / 1024).toFixed(2),
    totalMB: (performance.memory.totalJSHeapSize / 1024 / 1024).toFixed(2),
    limitMB: (performance.memory.jsHeapSizeLimit / 1024 / 1024).toFixed(2),
  });
}

// In Node.js (returns bytes)
console.log(process.memoryUsage());
// { rss, heapTotal, heapUsed, external, arrayBuffers }
```

---

### **3. How to Check Garbage Collection (GC)**

#### **A. In Chrome DevTools (Browser)**

1. **Manually trigger GC:**

- In the **Memory** or **Performance** tab, click the **trash-can icon** (`Collect garbage`).
- _Leak test:_ Take Snapshot 1 → open/close a React modal 5 times → click the trash-can icon → take Snapshot 2. Anything that remains allocated after a forced GC is likely still referenced somewhere.

1. **Watch GC events on the timeline:**

- In the **Performance** tab, record with **Memory** checked.
- Sudden vertical **drops** in the **JS Heap** line represent GC cycles reclaiming memory.
- Look for yellow/brown **`Minor GC` (Scavenge)** and **`Major GC` (Mark-Sweep-Compact)** blocks in the **Main** thread flame chart to see when GC paused execution and how many milliseconds it took.

#### **B. In Node.js**

Run your script with V8's GC trace flag to print every GC cycle to the terminal:

```bash
node --trace-gc app.js

```

You can also expose `global.gc()` for manual testing in local scripts:

```bash
node --expose-gc app.js

```

```js
if (global.gc) {
  global.gc(); // Forces a full garbage collection cycle
}
```

Here are complete answers covering all three items from your previous message—the **4-leak Markdown cheat sheet**, a **concrete Chrome Heap Snapshot Retainers walkthrough**, and a **3-question practice quiz** with answers.

---

### **1. The 4 Common React / JS Memory Leaks Cheat Sheet**

| Leak Type                        | Root Cause                                                                                                                                                   | Fix                                                                                                               |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| **Uncleaned Event Listeners**    | `addEventListener` / subscriptions registered in `useEffect` without a matching teardown (or passing an anonymous inline function to `removeEventListener`). | Use a named handler + `removeEventListener`, pass a shared `AbortController` `signal`, or use `useEventListener`. |
| **Forgotten Timers / Intervals** | `setInterval` / `setTimeout` closure pins `this`, state, or large arrays as a GC root even after unmount.                                                    | Store the timer ID, call `clearInterval(id)` / `clearTimeout(id)` in cleanup, and null out heavy refs.            |
| **Detached DOM Nodes**           | Element is removed from the DOM, but a module-level array, cache, `Map`, or `useRef` still holds a strong reference to it.                                   | Clear refs on unmount (`cache.el = null`) or key by DOM nodes with `WeakMap` / `WeakSet`.                         |
| **Lingering Closures**           | A long-lived callback (listener, logger, cached fn) captures a large object or shares a lexical scope with one that does.                                    | Extract only the primitive value needed (`const rowCount = rows.length`) before creating the closure.             |

---

### **2. Reading a Chrome DevTools Heap Snapshot `Retainers` Path**

1. **Take Snapshot 1** (Memory → Heap snapshot) on a clean page.
2. Open and close your suspect React component (e.g., `ChartModal`) **5 times**.
3. Click the **trash-can icon** (`Collect garbage`), then **Take Snapshot 2**.
4. Switch the view dropdown from **Summary** to **Comparison** (comparing Snapshot 2 to Snapshot 1).
5. Look for a constructor with a positive **`# Delta`** (for example, `Detached HTMLDivElement` or `ChartModal` fiber nodes with **+5**).
6. Click an instance in the top pane, then read the **Retainers** pane **from top to bottom** (it traces from the leaked object up to the GC root):

```text
Detached HTMLDivElement             ← Leaked node (not in document)
  └── ref in closure                ← Variable holding the node
        └── @callback in Window     ← Active event listener / setInterval
              └── Window / Global   ← GC Root (prevents collection!)

```

The **first line below the leaked node** that belongs to your code (like a `resize` handler, `setInterval`, or `cache` object) is where the missing cleanup belongs.

---

### **3. Quick Quiz: Stack vs. Heap, GC Roots & DevTools**

1. **Which memory region holds primitive values and function call frames, and which holds objects, closures, and DOM nodes?**

- **Answer:** **Call Stack** holds primitives (`number`, `string`, `boolean`, etc.), call frames, and pointers. **Memory Heap** holds objects, arrays, functions, closures, DOM nodes, and class instances.

1. **Why doesn't unmounting a React component automatically free its memory if an interval or event listener is still active?**

- **Answer:** Active timers and DOM event listeners act as **GC roots** (or are reachable from them). As long as their callback holds a closure over the component's state, props, or DOM node, the garbage collector cannot reclaim that memory.

1. **In Chrome DevTools' Performance tab (with Memory checked), what visual pattern indicates a memory leak vs. normal Garbage Collection?**

- **Answer:** Normal GC shows a **sawtooth** pattern (memory rises, then drops sharply when GC runs). A **memory leak** shows an upward **staircase** where memory keeps climbing and never drops back to its baseline after GC.
