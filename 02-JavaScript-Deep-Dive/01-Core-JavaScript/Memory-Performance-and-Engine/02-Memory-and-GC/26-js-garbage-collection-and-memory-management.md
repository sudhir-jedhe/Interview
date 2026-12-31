# Reachability and the Tri-color Marking Paradigm

JavaScript engines handle memory management through an automated Garbage Collector (GC) operating over the **Memory Heap**. Rather than relying on explicit developer deallocation, modern engines use **reachability analysis** (primarily Tri-color Mark-and-Sweep) augmented by the **Generational Hypothesis**.

---

### Reachability and the Tri-color Marking Paradigm

A value is memory-retained if and only if it is reachable from designated **GC Roots**:

* Global variables (`window` / `globalThis`)
* Active call stack frames (local variables and parameters)
* Internal engine registries (DOM wrappers, built-in prototypes)

Modern engines (such as V8’s *Orinoco* GC subsystem) implement **Tri-color Marking** to track reachability incrementally without freezing execution across the entire heap:

* **White:** Unvisited objects. At the end of the marking phase, any object remaining White is unreachable and marked for reclamation.
* **Grey:** Discovered objects that are reachable, but whose referenced child pointers have not yet been evaluated.
* **Black:** Fully processed objects. The object is reachable, and all its outgoing pointers have been traversed.

```
       [ GC Roots ]
            │
            ▼
       ┌─────────┐
       │  Black  │  ──► Fully scanned & reachable
       └────┬────┘
            │
            ▼
       ┌─────────┐
       │  Grey   │  ──► Discovered, pending child traversal
       └────┬────┘
            │
            ▼
       ┌─────────┐
       │  White  │  ──► Unreached / Garbage candidates
       └─────────┘

```

#### The Write Barrier

Because modern JS runs mark steps concurrently with user code (mutator threads), user code might overwrite an object reference:

> If a **Black** object is updated to point to a new **White** object, and no Grey object references it, a naive sweeper would accidentally free live memory.

Engines insert a JIT-compiled **Write Barrier** on every reference assignment (`obj.field = value`). When a Black object links to a White object, the barrier intercepts the write and turns the target object **Grey**, pushing it back onto the marking worklist.

---

### The Three Phases: Mark, Sweep, and Compact

1. **Marking:** Starting from roots, traverses pointer graphs. Live objects transition from White to Grey to Black.
2. **Sweeping:** Sequentially scans heap page allocation bitmaps. Memory occupied by objects that remained White is added back to page **Free-lists** for future allocation.
3. **Compacting (Defragmentation):** Over time, alternating allocations and frees lead to external memory fragmentation. The compactor moves surviving live objects to contiguous memory addresses on new pages and rewires all referencing pointers.

---

### Generational Garbage Collection

Marking the entire heap is too expensive to run frequently. Engines exploit the **Weak Generational Hypothesis**: *most objects die young* (short-lived function closures, intermediate promise wrappers, temporary array iterations).

The heap is physically segmented into two primary spaces:

```
┌─────────────────────────────────────────────────────────────┐
│                         HEAP MEMORY                         │
├──────────────────────────────┬──────────────────────────────┤
│       NEW SPACE (Nursery)    │      OLD SPACE (Tenured)     │
│   ┌───────────┬───────────┐  │  ┌────────────────────────┐  │
│   │ From-Space│  To-Space │  │  │ Old Pointer / Old Data │  │
│   └───────────┴───────────┘  │  └────────────────────────┘  │
│      Scavenger (Fast Copy)   │    Full Mark-Sweep-Compact   │
└──────────────────────────────┴──────────────────────────────┘

```

#### 1. New Space (The Nursery / Scavenger)

* Typically small (1 MB – 64 MB) and split into two semi-spaces: **From-Space** and **To-Space** (Cheney's Copying Algorithm).
* New allocations always land in From-Space.
* **Minor GC (Scavenge):**

1. Traverses live objects in From-Space.
2. Copies surviving objects sequentially into To-Space (compacting on write).
3. Swaps the roles of From-Space and To-Space. Dead objects left in the old From-Space are discarded en masse in a single pointer reset ($O(\text{survivors})$ cost rather than $O(\text{allocated})$).

* **Tenuring (Promotion):** If an object survives two consecutive Scavenge cycles, it is evacuated out of New Space into **Old Space**.

#### 2. The Remembered Set & Store Buffers

If a minor GC only inspects the New Space, how does it know if an Old Space object references a young object without scanning the entire Old Space?

* The engine maintains a **Remembered Set** via a specialized Write Barrier.
* Whenever an Old Space pointer is updated to reference an object in New Space, that address is logged into a dedicated **Store Buffer**.
* Minor GC treats the Store Buffer as an additional ephemeral set of GC Roots.

#### 3. Old Space (Major GC)

* Houses long-lived objects: closures, cached state, singletons, promoted objects, and large object pages.
* Uses **Major GC (Full Mark-Sweep-Compact)**.
* Because Old Space can grow to gigabytes, modern engines do not run this in a single monolithic Stop-The-World (STW) pause.

---

### Low-Latency Techniques in Modern Engines

| Technique               | Mechanism                                                                                                   | Latency Impact                                              |
| ----------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| **Incremental Marking** | Breaks marking into tiny 1–2 ms slices interspersed between JS task execution slices.                       | Eliminates multi-hundred-millisecond UI freezes.            |
| **Concurrent Marking**  | Background helper threads scan and color the heap graph while the main thread continues running JavaScript. | Moves 70–80% of marking work entirely off the main thread.  |
| **Parallel Compaction** | Helper threads move memory pages and rewrite pointers simultaneously during the remaining STW phase.        | Drastically reduces physical sweep and compaction duration. |

Explain the execution order of microtasks, macrotasks, and rendering frames when multiple DOM events trigger in succession.

In HTML/browser specifications, event listeners, task queues, and rendering steps interact under strict turn-based semantics. The execution order depends fundamentally on whether multiple events are dispatched **asynchronously via real user interaction** (or task scheduler) or **synchronously via code execution (`dispatchEvent` / `.click()`)**.

---

### The Event Loop Turn Architecture

A browser event loop turn follows this invariant sequence:

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Dequeue and run ONE Task (Macrotask)                     │
│    (e.g., User click event callback dispatch)               │
└──────────────────────────────┬──────────────────────────────┘
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. Perform Microtask Checkpoint                              │
│    (Drain the microtask queue completely until empty)       │
└──────────────────────────────┬──────────────────────────────┘
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. Update the Rendering (if rendering opportunity exists)   │
│    - Resize / Scroll events                                 │
│    - requestAnimationFrame callbacks                        │
│    - Style recalculation & Layout (Reflow)                  │
│    - Paint & Compositing                                    │
└─────────────────────────────────────────────────────────────┘

```

---

### Scenario A: Real User Interactions (Asynchronous Successive Events)

Consider a user clicking a button inside a container where both have distinct click handlers, or clicking two elements in rapid succession.

Each distinct browser-level event dispatch originates as a **separate task** in the Macrotask queue.

```javascript
button.addEventListener('click', () => {
  Promise.resolve().then(() => console.log('Microtask 1'));
  console.log('Listener 1');
});

container.addEventListener('click', () => {
  Promise.resolve().then(() => console.log('Microtask 2'));
  console.log('Listener 2');
});

```

When a user physically clicks the button:

1. **Target Phase Task (Button):** The browser pushes the button's event dispatch task to the task queue and executes it.

* `console.log('Listener 1')` fires.
* `Promise.resolve().then(...)` queues `Microtask 1`.
* **Call stack empties.**

1. **Microtask Checkpoint:** The microtask queue is immediately drained *before* moving to the next task or phase.

* `console.log('Microtask 1')` runs.

1. **Bubbling Phase Task (Container):** The event traversal dispatches the container listener as the next scheduled task phase.

* `console.log('Listener 2')` fires.
* `Promise.resolve().then(...)` queues `Microtask 2`.
* **Call stack empties.**

1. **Microtask Checkpoint:** Drains again.

* `console.log('Microtask 2')` runs.

<details><summary>Show Output</summary>


```
Listener 1
Microtask 1
Listener 2
Microtask 2

```


</details>

---

### Scenario B: Programmatic Dispatch (`button.click()` or `dispatchEvent`)

When triggered via JavaScript, event dispatching is entirely **synchronous**:

```javascript
button.addEventListener('click', () => {
  Promise.resolve().then(() => console.log('Microtask 1'));
  console.log('Listener 1');
});

container.addEventListener('click', () => {
  Promise.resolve().then(() => console.log('Microtask 2'));
  console.log('Listener 2');
});

button.click(); // Synchronous execution
console.log('Synchronous Script End');

```

1. `button.click()` invokes the event dispatch synchronously within the **same** call stack frame.
2. Listener 1 runs:

* Prints `Listener 1`.
* Enqueues `Microtask 1`.
* The call stack does **not** empty because `button.click()` is still executing the bubbling sequence synchronously.

1. Listener 2 runs immediately:

* Prints `Listener 2`.
* Enqueues `Microtask 2`.

1. `button.click()` finishes returning, and the outer script continues:

* Prints `Synchronous Script End`.

1. The synchronous script finishes, and the call stack empties.
2. **Microtask Checkpoint executes:** Both microtasks are drained in order.

<details><summary>Show Output</summary>


```
Listener 1
Listener 2
Synchronous Script End
Microtask 1
Microtask 2

```


</details>

---

### Integration with Rendering Frames (`requestAnimationFrame`)

Browsers target display refresh intervals (e.g., 60Hz = ~16.6ms, 120Hz = ~8.3ms). A rendering update does **not** run after every task; it only occurs during a **Rendering Opportunity**:

```
[ Task 1 ] ──► [ Microtasks ]
     │
[ Task 2 ] ──► [ Microtasks ]
     │
[ VSync Signal Triggered ]
     ▼
┌─────────────────────────────────────────────────────────────┐
│ Rendering Pipeline:                                         │
│ 1. Dispatch `resize` / `scroll` tasks                       │
│ 2. Run `requestAnimationFrame` (rAF) callbacks              │
│ 3. Run microtasks queued inside rAF callbacks               │
│ 4. Recalculate Styles, Layout, Paint, and Composite         │
└─────────────────────────────────────────────────────────────┘
     │
[ Task 3 (e.g., setTimeout / next Event) ] ──► [ Microtasks ]

```

#### Key Rendering Timing Rules

1. **`requestAnimationFrame` runs before Layout & Paint:** Callbacks queued via `rAF` execute right before the browser computes styles and geometry for the upcoming physical frame.
2. **Microtasks inside `rAF` run before Paint:** If you resolve a Promise inside a `requestAnimationFrame` callback, that microtask queue drains immediately before the engine proceeds to Recalculate Styles and Layout.
3. **`requestVideoFrameCallback` runs earlier:** If video frames are updating, `rVFC` triggers prior to standard window `rAF`.
4. **Rendering skips if the tab is backgrounded:** Browsers throttle or pause the rendering step entirely when a tab is in the background, but macrotasks and microtasks continue to process (subject to standard timer throttling).

---

### Comparative Execution Flow Matrix

| Stage                       | Triggered By                                | Call Stack Behavior                        | When Microtasks Drain                                               |
| --------------------------- | ------------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------- |
| **User Event**              | Hardware interrupt (mouse, keyboard, touch) | Separate macrotask per listener invocation | **Immediately after each listener** finishes and returns to root    |
| **Synthetic Event**         | `element.dispatchEvent()` or `.click()`     | Single synchronous stack down the tree     | **Only after the entire dispatch call** and caller script exit      |
| **`requestAnimationFrame`** | Display refresh synchronization (VSync)     | Runs during the rendering loop             | **Immediately after the rAF callback phase**, prior to style/layout |
| **Timers (`setTimeout`)**   | Timer expiration queue                      | Distinct macrotask                         | **Immediately after the timer callback** finishes                   |

Show how scheduler.yield() and cooperative multitasking prevent UI frame starvation caused by microtask queue saturation.

### The Root Cause: Microtask Queue Starvation

The HTML specification dictates that once the JavaScript engine enters a microtask checkpoint, it drains the microtask queue **completely until empty**. If a microtask schedules another microtask (e.g., via recursive `Promise.resolve().then(...)` or `queueMicrotask`), the engine continues looping within that same checkpoint:

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Current Task Ends                                        │
└──────────────────────────────┬──────────────────────────────┘
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. Microtask Checkpoint (STUCK IN LOOP)                     │
│    Microtask A ──► Microtask B ──► Microtask C ──► ...      │
└──────────────────────────────┬──────────────────────────────┘
                               │
               ❌ BLOCKED: Engine cannot proceed
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. Rendering Pipeline / User Input Dispatch                 │
│    (Frame Starvation -> Dropped Frames / Severe INP Spikes) │
└─────────────────────────────────────────────────────────────┘

```

Because rendering updates (rAF, style recalculations, layouts, compositing) and hardware input events execute as distinct tasks or render phases on the event loop, an unbounded microtask loop directly starves the browser from drawing frames and responding to user taps.

---

### The Evolution: Workarounds vs. `scheduler.yield()`

Historically, breaking up synchronous work required yielding back to the macrotask queue. However, traditional techniques introduce latency and task-ordering defects:

| Primitive                        | Mechanism                                                                                                                                                     | Major Drawback                                                                                                                             |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `setTimeout(fn, 0)`              | Clamps to a minimum 4ms delay after nested calls (HTML spec); yields control to the back of the macrotask queue behind background/idle work.                  | Introduces artificial scheduling latency (4–15ms) and loses task priority.                                                                 |
| `MessageChannel` (`postMessage`) | Bypasses the 4ms clamp; yields immediately as a macrotask.                                                                                                    | Places the continuation at the **tail** of the task queue behind other unrelated tasks, losing execution context and priority.             |
| **`scheduler.yield()`**          | Yields execution to let higher-priority tasks (input, paint) process, then resumes the remainder as a prioritized task at the **front** of its priority band. | Standardized cooperative multitasking primitive designed specifically to prevent frame drops and optimize Interaction to Next Paint (INP). |

---

### Mechanics of `scheduler.yield()`

`scheduler.yield()` pauses the current execution, yields the main thread back to the browser's event loop to service pending work (such as handling a click, running a rendering frame, or processing high-priority network callbacks), and then **re-queues the remaining work directly at the front of the scheduler queue**.

```
Execution running Chunk 1
        │
        ▼
await scheduler.yield()
        │
        ├─► Main Thread Yielded
        │     ├─► User Input Task runs (e.g., pointerdown)
        │     └─► Rendering Update runs (Style, Layout, Paint)
        │
        ▼
Execution Resumes immediately at Chunk 2

```

---

### Concrete Implementation: Chunked Processing

#### The Anti-Pattern: Microtask Saturation

In the snippet below, processing 100,000 items with chained promises locks the thread entirely inside the microtask checkpoint, freezing animations and dropped interactions:

```javascript
// ❌ Saturated Microtask Queue: Freezes UI and starves rendering
async function processLargeDataSet(items) {
  for (const item of items) {
    heavyComputation(item);
    
    // BAD: queueMicrotask or Promise.resolve() stays in the checkpoint!
    await Promise.resolve(); 
  }
}

```

#### The Solution: Cooperative Chunking with `scheduler.yield()`

Using a deadline-based slicing model (similar to Chrome's 50ms long-task threshold, typically budgeting ~5–16ms per slice):

```javascript
// ✅ Cooperative Multitasking: Yields before blocking the next frame
async function processDataSetCooperatively(items, budgetMs = 8) {
  let deadline = performance.now() + budgetMs;

  for (let i = 0; i < items.length; i++) {
    heavyComputation(items[i]);

    // Check if the current time budget has expired
    if (performance.now() >= deadline) {
      if ('scheduler' in window && 'yield' in window.scheduler) {
        // Native yield: Lets paint and user inputs run, then resumes prioritized
        await window.scheduler.yield();
      } else {
        // Fallback: MessageChannel macrotask yield
        await yieldMacrotask();
      }

      // Reset the deadline for the next slice
      deadline = performance.now() + budgetMs;
    }
  }
}

// Fallback utility for browsers lacking native scheduler.yield
function yieldMacrotask() {
  return new Promise((resolve) => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = () => resolve();
    port2.postMessage(null);
  });
}

```

---

### Priority Inheritance with `scheduler.postTask()`

`scheduler.yield()` also inherits the priority of its enclosing `scheduler.postTask()` context (`'user-blocking'`, `'user-visible'`, or `'background'`).

```javascript
await scheduler.postTask(async () => {
  doInitialWork();

  // Yields to allow immediate paints/inputs, but retains 'user-blocking' priority
  await scheduler.yield();

  doFollowUpWork();
}, { priority: 'user-blocking' });

```

When execution resumes after the yield, the remaining steps are scheduled with `'user-blocking'` precedence, ensuring that the background tasks in the macrotask queue cannot step in front of urgent UI work.
