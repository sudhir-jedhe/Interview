# Performance Issue

Your click handler takes 20ms. So why does your UI take 500ms to respond?
You optimize the handler, but the page still feels slow.

Here’s what many developers overlook:
A slow interaction doesn’t always mean a slow event handler.
The delay could happen before your code even runs. Or after your handler finishes.
That’s why Interaction to Next Paint (INP) matters.

But knowing your INP score is only half the story.
The real challenge is finding what’s causing the delay and what to fix.

We’ve broken down the three phases of an interaction, what slows each one down, and how to find the real bottleneck.

Swipe through before optimizing your next slow interaction. →

Have you ever optimized a handler only to discover the bottleneck was somewhere else?

An interaction lifecycle is split across three distinct phases between user intent and pixels hitting the screen: **Input Delay**, **Processing Duration**, and **Presentation Delay**.

Optimizing a click handler that takes 20ms will yield negligible real-world improvements if 480ms of the remaining budget is lost before the handler fires or after it returns.
[text](../../12-Interview-Prep-and-Books/1793603151813.pdf)

```text
User Action (Click / Tap / Key)
 │
 ├── 1. Input Delay ────────── Main thread blocked; event queued in task queue
 │                            (Hydration, background timers, heavy script evaluation)
 │
 ├── 2. Processing Duration ── Event listeners execute (Your 20ms handler + 3rd parties)
 │
 └── 3. Presentation Delay ── Browser produces the next visual frame
                              (React reconciliation, style recalcs, layout, paint)
 │
Next Paint (Frame Presented)

```

---

### The Three Phases & Root Causes

#### 1. Input Delay (Before your handler runs)

* **What happens**: The user clicks or taps, but the browser cannot dequeue the user-interaction event because the main thread is occupied by an ongoing long task.

* **Common culprits**:
* Massive client-side hydration passes blocking CPU execution.

* Heavy background intervals (`setInterval` / `setTimeout`), analytics pings, or logging queues running concurrently.

* Parsing and executing large unbundled or un-split third-party JavaScript bundles (ad tech, tag managers, session replays).

* Stacking interactions (the user clicked rapidly, and previous interaction handlers are still processing).

* **How to fix it**:
* Code-split large bundles and delay third-party script bootup until after the page is idle.
* Yield to the main thread during heavy initialization using `scheduler.yield()` or micro-chunking with `setTimeout(..., 0)`.
* Break monolithic hydration into selective hydration or island architectures.

---

#### 2. Processing Duration (While your handler runs)

* **What happens**: The time spent executing all attached event callbacks for that interaction (`pointerdown`, `mousedown`, `click`, etc.).

* **Common culprits**:
* Performing heavy synchronous computation, sorting, or data transformation inside the handler.

* Third-party tracking scripts attaching synchronous event listeners to the same target or window.

* Triggering synchronous layout thrashing (reading layout properties like `element.offsetHeight` immediately after mutating DOM styles).

* **How to fix it**:
* Offload CPU-intensive parsing, sorting, or cryptography to a Web Worker.
* Separate **urgent visual feedback** (setting a loading indicator or active state) from **non-urgent work** using `startTransition` in React or queuing non-critical work via `requestIdleCallback`.

---

#### 3. Presentation Delay (After your handler finishes)

* **What happens**: The event callback has completely exited, but the browser must compute styles, calculate geometric layout, composite layers, and paint the pixels for the next frame.

* **Why it stalls**: This is where most React and modern SPA developers lose their time budget without realizing it. Even if a handler finishes in 20ms, it may trigger state updates that cause:
* Re-rendering hundreds or thousands of unmemoized component subtrees.
* Large DOM tree mutations causing massive **Style Recalculation** and **Layout / Reflow** cycles across deep DOM trees.

* Inadvertently invalidating composited GPU layers.

* **How to fix it**:
* Keep the DOM tree flat and minimize deep nesting.
* Use CSS `content-visibility: auto` to defer layout and painting for off-screen list elements.
* Avoid synchronous re-renders across the entire viewport; localize state updates to the leaf components that actually need visual changes.
* Ensure CSS transitions leverage GPU-composited properties (`transform`, `opacity`) instead of trigger-heavy properties (`top`, `left`, `width`, `height`, `margin`).

---

### Diagnosing the Exact Phase in DevTools

1. Open **Chrome DevTools** → **Performance** tab.
2. Check **Screenshots** and hit **Record**.
3. Perform the user interaction and stop the recording.
4. Locate the **Interactions** track:

* Click on the interaction bar (labeled `Pointer` or `Keyboard`).
* Inspect the **Summary** drawer at the bottom: it breaks down the exact milliseconds spent in **Input Delay**, **Processing Duration**, and **Presentation Delay**.

1. Trace the longest chunk:

* If **Input Delay** is high: Look upwards at the **Main** track prior to the interaction to find the blocking long task.

* If **Presentation Delay** is high: Look right after the handler exits to see the duration of `Recalculate Style`, `Layout`, and `Commit` blocks.
