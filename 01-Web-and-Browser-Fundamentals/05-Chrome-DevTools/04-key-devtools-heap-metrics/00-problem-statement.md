# Key DevTools Heap Metrics

Locating and debugging JavaScript memory leaks in Chrome DevTools requires analyzing the **Heap**—the memory region where objects, closures, and DOM nodes reside.

Memory leaks occur when objects that are no longer needed by the application remain reachable from the **GC Root** (e.g., `window`, active execution stacks, DOM tree), preventing the garbage collector from freeing them.

---

### Key DevTools Heap Metrics

Before taking snapshots, understand the three critical columns in the DevTools Memory panel:

| Metric            | Definition                                                                                                                       | Significance                                                                                |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| **Shallow Size**  | Memory held directly by the object itself (e.g., object header, primitive values).                                               | Usually small unless the object is a large Array or TypedArray.                             |
| **Retained Size** | Total memory freed once the object is garbage-collected (the object itself + all descendant objects it exclusively keeps alive). | **The primary metric for leak detection.** High retained size indicates a root leak source. |
| **Distance**      | The shortest path length of references from the object to a **GC Root**.                                                         | Smaller distance = closer to global scope (easier to locate the culprit reference).         |

---

### Technique 1: Detecting Leaks with Heap Snapshots

Heap Snapshots capture a point-in-time static map of all allocated objects. The most effective way to isolate leaks is the **Three-Snapshot Technique**.

#### Step 1: The 3-Snapshot Workflow

1. Open Chrome DevTools $\rightarrow$ **Memory** tab $\rightarrow$ Select **Heap snapshot**.
2. Click **Collect garbage** (trash can icon) to ensure a clean baseline.
3. Take **Snapshot 1** (Initial baseline state).
4. Perform the suspected leaky user interaction (e.g., open and close a modal, navigate to a page and back) **once**.
5. Take **Snapshot 2**.
6. Repeat the exact same interaction 3–5 times, then click garbage collect.
7. Take **Snapshot 3**.

#### Step 2: Isolating the Leaked Memory

1. Select **Snapshot 3** in the left sidebar.
2. Change the top perspective dropdown from **Summary** to **Comparison** (or **Objects allocated between Snapshot 1 and 2**).
3. Sort the table by **# Delta** (count difference) or **Size Delta** in descending order.
4. Any object class with a positive `# Delta` after repeated actions and garbage collection represents **retained memory**.

```text
Snapshot Perspective Dropdown:
[ Summary ▼ ]  --->  Change to [ Comparison ▼ ]  (Select Snapshot 1 as baseline)

```

#### Step 3: Finding Detached DOM Nodes

Detached DOM nodes occur when an HTML element is removed from the DOM tree (`element.remove()`), but a JavaScript variable or event listener still holds a reference to it.

1. In the **Summary** view filter box, type **`Detached`**.
2. Expand categories like `Detached HTMLDivElement` or `Detached HTMLButtonElement`.
3. In the lower **Retainers** panel, inspect the reference chain:

- **Yellow highlight:** Object is referenced directly from JavaScript.
- **Red highlight:** Detached DOM node referenced from a yellow JS object.
- Trace the retainer tree upward from bottom to top until you find the variable (e.g., `window.cachedNode` or an uncleaned closure variable).

---

### Technique 2: Debugging with Allocation Instrumentation on Timeline

While Heap Snapshots show _what_ is leaked, the **Allocation Timeline** shows _when_ and _where_ (in source code) the memory was allocated.

#### Step-by-Step Timeline Workflow

1. Open **Memory** tab $\rightarrow$ Select **Allocation instrumentation on timeline** $\rightarrow$ Click **Start**.
2. Perform the suspicious user actions repeatedly.
3. Observe the vertical bar chart appearing in real time at the top:

- 🟦 **Blue Bars:** Memory allocated during that time slice that is **still retained** in memory.
- ⬜ **Grey Bars:** Memory allocated during that time slice that has since been **garbage-collected**.

1. Click the garbage can icon mid-recording to force GC.
2. Stop the recording.
3. **Analyze Spikes:** Click and drag a selection box over a time window containing tall **Blue Bars**.
4. The bottom pane will filter exclusively to objects allocated during that slice that were never cleaned up. Expand the object and click the file link under `Allocation stack` to jump directly to the line of code that created it.

---

### Common Memory Leak Patterns & Code Fixes

#### 1. Uncleaned Event Listeners / Subscriptions

```javascript
// ❌ LEAK: Event listener retains scope and DOM reference after element removal
function setupButton() {
  const btn = document.getElementById("submit-btn");
  const heavyData = new Array(1000000).fill("data");

  btn.addEventListener("click", () => {
    console.log(heavyData.length);
  });
}

// ✅ FIX: Clean up listener or use AbortController
function setupButtonFixed() {
  const btn = document.getElementById("submit-btn");
  const controller = new AbortController();

  btn.addEventListener(
    "click",
    () => {
      console.log("Clicked");
    },
    { signal: controller.signal },
  );

  // Call controller.abort() when unmounting/destroying UI
  return () => controller.abort();
}
```

#### 2. Forgotten Timers / Intervals

```javascript
// ❌ LEAK: Interval closure keeps 'this' or outer state alive indefinitely
class ChartWidget {
  constructor() {
    this.data = new Array(1000000);
    this.timer = setInterval(() => {
      this.updateChart();
    }, 1000);
  }
}

// ✅ FIX: Explicitly clear interval when component unmounts
destroy() {
  clearInterval(this.timer);
  this.data = null;
}

```

That `ChartWidget` example nails the exact memory-leak mechanism: the active `setInterval` callback forms a closure over `this`, which pins the entire `1,000,000`-element `this.data` array in memory as a GC root until `clearInterval(this.timer)` is called (and nulling `this.data` releases the reference immediately even if something else still holds the widget instance).

Here is the React equivalent and a couple of subtle timer pitfalls worth noting alongside your example:

---

### **1. The React Functional Component Equivalent**

In React, `useEffect` cleanup replaces `destroy()`. Use a functional state updater (`prev => ...`) inside `setInterval` so you don't close over stale state:

```js
// ❌ LEAK: Interval keeps running and updating state after unmount
function LiveChart() {
  const [ticks, setTicks] = useState(0);

  useEffect(() => {
    setInterval(() => {
      setTicks((prev) => prev + 1);
    }, 1000);
    // Missing cleanup!
  }, []);

  return <div>Ticks: {ticks}</div>;
}

// ✅ FIX: Return clearInterval from useEffect
function LiveChart() {
  const [ticks, setTicks] = useState(0);

  useEffect(() => {
    const timerId = setInterval(() => {
      setTicks((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, []);

  return <div>Ticks: {ticks}</div>;
}
```

---

### **2. Common Timer Pitfalls Beyond `clearInterval`**

| **Pitfall**                             | **Why It Happens**                                                                                                              | **Fix**                                                                                                                             |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| **Forgotten `setTimeout` on unmount**   | A delayed callback fires after the component unmounts, keeping its closure alive (e.g., toast auto-dismiss, debounce).          | Always store the ID and call `clearTimeout(id)` in cleanup.                                                                         |
| **Double timers in Strict Mode**        | React 18/19 `<StrictMode>` runs `mount → effect → cleanup → effect` in dev. Without cleanup, two intervals tick simultaneously. | Always return `() => clearInterval(id)`.                                                                                            |
| **Stale closures inside `setInterval`** | With `[]` deps, reading `count` or a prop directly inside the interval sees only the initial render's value.                    | Use functional updaters (`setCount(c => c + 1)`) or a `latestCallback` ref (like `react-use-kit`'s `useInterval` and `useTimeout`). |
| **Overlapping async ticks**             | If an async task inside `setInterval` takes longer than the interval delay, multiple calls stack up in flight.                  | Use recursive `setTimeout` scheduled _after_ the `await` completes (checking an `isMounted` / `cancelled` flag).                    |

---

### **3. Note on `destroy()` Safety**

In class-based widgets like `ChartWidget`, it's also good practice to guard against double-calling `destroy()` and reset `this.timer = null`:

```js
destroy() {
  if (this.timer !== null) {
    clearInterval(this.timer);
    this.timer = null;
  }
  this.data = null;
}

```

#### 3. Detached DOM References in Caches

```javascript
// ❌ LEAK: Storing DOM references in global object or module-level scope
const elementCache = [];

function trackElement(id) {
  const el = document.getElementById(id);
  elementCache.push(el); // Keeps 'el' alive even after DOM removal
  el.remove();
}

// ✅ FIX: Use WeakSet / WeakMap so references don't block Garbage Collection
const elementCacheFixed = new WeakSet();

function trackElementFixed(id) {
  const el = document.getElementById(id);
  elementCacheFixed.add(el); // Allows GC to clean 'el' once removed from DOM
  el.remove();
}
```

Tracking JS Heap size continuously during active user sessions helps catch progressive memory leaks—where memory steadily grows over time during routine app usage rather than spiking in a single snapshot.

Chrome DevTools provides two primary tools for continuous memory monitoring: the real-time **Performance Monitor** and the **Performance Panel Memory Track**.

---
