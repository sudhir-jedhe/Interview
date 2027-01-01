# Promise.all vs Promise.allSettled

### 1. `Promise.all` vs `Promise.allSettled`

| Feature                   | `Promise.all`                                                                                                     | `Promise.allSettled`                                                                                                     |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **Fulfillment Condition** | Resolves only when **all** input promises resolve.                                                                | Resolves when **all** input promises finish, regardless of outcome.                                                      |
| **Rejection Handling**    | **Short-circuits immediately** on the first rejection with that error.                                            | **Never rejects**; aggregates all outcomes.                                                                              |
| **Output Shape**          | An array of resolved values: `[val1, val2]`.                                                                      | An array of status objects: `[{ status: 'fulfilled', value }, { status: 'rejected', reason }]`.                          |
| **Primary Use Case**      | Dependent parallel operations where all tasks are mandatory (e.g., fetching user profile + permissions together). | Independent tasks where partial failure is acceptable (e.g., bulk analytics pings, sending multiple independent emails). |

---

### 2. `Promise.race` vs `Promise.any`

| Feature                 | `Promise.race`                                                                          | `Promise.any`                                                                                   |
| ----------------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| **Resolution Trigger**  | Settles as soon as the **first promise settles** (either resolves **or** rejects).      | Resolves as soon as the **first promise resolves** (ignores rejections until all fail).         |
| **Rejection Condition** | Rejects if the first promise to settle happens to reject.                               | Rejects only if **every** promise rejects, returning an `AggregateError`.                       |
| **Primary Use Case**    | Implementing network timeouts (racing an API request against a `setTimeout` rejection). | Redundant fallback fetching (querying multiple CDN mirrors and using whichever succeeds first). |

---

### 3. `async`/`await` vs `.then()`

| Feature               | `async` / `await`                                                                                     | `.then()` Chaining                                                                                                 |
| --------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **Syntax Style**      | Synchronous-looking, sequential flow built on top of generators/coroutines.                           | Callback-driven functional pipelines.                                                                              |
| **Error Handling**    | Standard `try / catch / finally` blocks.                                                              | `.catch()` handlers appended to the chain.                                                                         |
| **Scope & Variables** | Variables declared in the outer scope remain directly accessible across sequential awaits.            | Passing values down multiple `.then()` steps often requires nesting, closure variables, or returning tuple arrays. |
| **Stack Traces**      | Clearer stack traces because JavaScript engines maintain async stack frames through the await points. | Can lead to segmented, harder-to-debug stack traces across promise boundaries.                                     |

---

### 4. `setTimeout` vs `setInterval`

| Feature                  | `setTimeout`                                                                                                        | `setInterval`                                                                                                                                           |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Execution**            | Runs the callback **once** after a specified minimum delay.                                                         | Repeatedly queues the callback at a fixed interval until cleared.                                                                                       |
| **Drift & Overlap Risk** | **No overlap**. Recursive `setTimeout` guarantees the previous execution finishes before scheduling the next delay. | **Drift & stacking risk**. If execution time exceeds the interval delay, callbacks can fire back-to-back without the intended pause between executions. |
| **Cancellation**         | `clearTimeout(timerId)`                                                                                             | `clearInterval(intervalId)`                                                                                                                             |

---

### 5. Microtask vs Macrotask (Task)

In the JavaScript Event Loop, asynchronous work is split between two distinct queues with strict priority rules:

| Attribute              | Microtask Queue                                                                                                              | Macrotask Queue (Task Queue)                                                                |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| **APIs**               | `Promise.then/catch/finally`, `queueMicrotask`, `MutationObserver`, `process.nextTick` (Node.js).                            | `setTimeout`, `setInterval`, `setImmediate` (Node.js), I/O operations, UI rendering events. |
| **Execution Priority** | **High / Immediate**. The engine completely drains the microtask queue after every macrotask and before the browser renders. | **Standard**. Exactly one macrotask is dequeued and executed per event loop iteration.      |
| **Rendering Impact**   | Recursive microtasks will starve the event loop, freezing UI rendering and user interactions completely.                     | Scheduled between render frames, allowing the browser to repaint and remain responsive.     |

#### Event Loop Execution Order

1. Run synchronous code on the Call Stack.
2. When the Call Stack empties, process **all available microtasks** until the microtask queue is completely empty (including microtasks queued by other microtasks).
3. Perform UI re-renders (if running in a browser environment and due for a frame).
4. Dequeue and run **one macrotask** from the macrotask queue.
5. Repeat from Step 2.

### 1. `xhr.abort()` vs `fetch()` + `AbortController`

| Dimension              | `xhr.abort()` (XMLHttpRequest)                                                      | `fetch()` + `AbortController`                                                                                                                    |
| ---------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **API Architecture**   | Imperative, instance-coupled method directly on the `XMLHttpRequest` object.        | Decoupled observer primitive (`AbortController` / `AbortSignal`) passed via standard request options.                                            |
| **Scope & Fan-out**    | Scoped strictly to that single XHR instance. Cannot cancel other ongoing tasks.     | **One signal can cancel many targets simultaneously**: multiple fetches, Web Workers, event listeners (`{ signal }`), and custom async routines. |
| **Rejection Behavior** | Fires the `abort` event on the XHR instance; readyState changes to `0` (UNSENT).    | Rejects the `fetch` promise immediately with a `DOMException` named `"AbortError"`.                                                              |
| **Memory / Lifetime**  | If an XHR is held in memory, its cancellation state is trapped inside the instance. | Signals are lightweight event targets that can be passed across decoupled modules without exposing the trigger (`controller.abort()`).           |

---

### 2. `setTimeout` vs `AbortSignal.timeout()`

#### `setTimeout` (Manual Network Timeout)

```javascript
const controller = new AbortController();
const timeoutId = setTimeout(() => controller.abort(), 5000);

try {
  const res = await fetch(url, { signal: controller.signal });
} finally {
  clearTimeout(timeoutId); // Must manually clear to prevent timer leaks
}
```

- **Drawbacks**: Requires declaring a controller, setting a timer, manually clearing the timer inside `finally` to avoid memory retention/unnecessary aborts, and rejects with a generic `AbortError`.

#### `AbortSignal.timeout(ms)`

```javascript
try {
  const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
} catch (err) {
  if (err.name === "TimeoutError") {
    // Explicitly timed out by the browser
  }
}
```

- **Advantages**:
- Self-contained factory method with native browser timer cleanup.
- Rejects with a distinct **`TimeoutError`** `DOMException` rather than a generic `AbortError`, allowing clear differentiation between an intentional user abort and an elapsed deadline.

---

### 3. Manual Signal Chaining vs `AbortSignal.any()`

When an operation needs to cancel if **either** the user clicks "Cancel" **or** a 5-second deadline expires:

#### Manual Chaining (Legacy Pattern)

```javascript
function raceSignals(userSignal, timeoutSignal) {
  const controller = new AbortController();

  const onAbort = (sig) => {
    controller.abort(sig.reason);
    cleanup();
  };

  function cleanup() {
    userSignal.removeEventListener("abort", onUserAbort);
    timeoutSignal.removeEventListener("abort", onTimeoutAbort);
  }

  const onUserAbort = () => onAbort(userSignal);
  const onTimeoutAbort = () => onAbort(timeoutSignal);

  if (userSignal.aborted) return userSignal;
  if (timeoutSignal.aborted) return timeoutSignal;

  userSignal.addEventListener("abort", onUserAbort);
  timeoutSignal.addEventListener("abort", onTimeoutAbort);

  return controller.signal;
}
```

- Requires managing manual listeners, handling pre-aborted signals, preventing memory leaks on settled requests, and forwarding `reason`.

#### `AbortSignal.any()` (Modern Standard)

```javascript
const userController = new AbortController();
const combinedSignal = AbortSignal.any([
  userController.signal,
  AbortSignal.timeout(5000),
]);

// Automatically triggers if ANY of the input signals trigger,
// adopting the first triggered signal's abort reason.
await fetch(url, { signal: combinedSignal });
```

---

### 4. `signal.aborted` vs the `'abort'` Event

| Dimension               | `signal.aborted` (Boolean Check)                                                                                         | `signal.addEventListener('abort', fn)`                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| **Check Mechanism**     | **Synchronous, point-in-time check**. Inspects whether the signal is already in an aborted state at that exact tick.     | **Asynchronous event listener**. Subscribes to future abort transitions.                                                              |
| **The Pre-Abort Trap**  | Won't notify you if the abort happens later during an in-flight operation.                                               | **Will never fire** if the signal was _already aborted_ before the listener was registered.                                           |
| **Best Practice Usage** | Polling loops, start-of-function bailouts, or prior to kicking off heavy sync computation: `if (signal.aborted) return;` | Bridging async operations or non-native async workflows: registering teardown callbacks, closing sockets, or terminating Web Workers. |

#### Robust Pattern (Covering Both)

```javascript
function executeTask(signal) {
  // 1. Guard against pre-aborted signals
  if (signal.aborted) {
    throw signal.reason;
  }

  return new Promise((resolve, reject) => {
    const cleanup = () => {
      /* free resources */
    };

    // 2. Listen for future aborts
    signal.addEventListener(
      "abort",
      () => {
        cleanup();
        reject(signal.reason);
      },
      { once: true },
    );

    runOperation((data) => {
      signal.removeEventListener("abort", cleanup);
      resolve(data);
    });
  });
}
```

---

### 5. One Generic `catch` vs Discriminating `error.name`

#### The Problem with a Generic `catch`

```javascript
try {
  await fetch(url, { signal: controller.signal });
} catch (error) {
  // WRONG: Treats intentional cancellations, timeouts, and network drops identically
  toast.error("Failed to save data. Please try again.");
}
```

- **Failure Modes**:
- Suppresses genuine network or DNS failures.
- Shows misleading error alerts to users who simply clicked "Cancel" or typed into an autocompleting search box.
- Masks actual runtime `TypeError` bugs occurring inside downstream response handlers.

#### Discriminating via `error.name`

```javascript
try {
  const res = await fetch(url, { signal });
  const data = await res.json();
  return data;
} catch (error) {
  // 1. User / component intentional cancellation
  if (error.name === "AbortError") {
    // Normal lifecycle event (e.g. component unmount, debounce supersession)
    // Silent return or debug log only
    return null;
  }

  // 2. Gateway / client deadline exceeded
  if (error.name === "TimeoutError") {
    toast.error("The request took too long. Please check your connection.");
    return null;
  }

  // 3. Genuine network errors or code execution failures
  reportToMonitoring(error);
  toast.error("Something went wrong. Please try again.");
  throw error;
}
```

### 1. Individual Event Listeners vs Event Delegation

| Dimension              | Individual Listeners                                                                                                                                    | Event Delegation                                                                                                                                                    |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mechanics**          | Attaches a separate listener function to every individual DOM node: `nodes.forEach(el => el.addEventListener('click', fn))`.                            | Attaches a single listener to a common ancestor: `parent.addEventListener('click', fn)` and inspects `event.target`.                                                |
| **Memory Consumption** | Scales linearly ($O(N)$). Binding listeners to hundreds or thousands of rows/cells creates significant memory overhead and garbage-collection pressure. | Constant ($O(1)$) memory footprint regardless of how many child elements exist inside the container.                                                                |
| **Dynamic Children**   | Requires manually binding listeners whenever new items are appended via AJAX/state and unbinding them before removal to prevent memory leaks.           | **Automatically handles dynamic nodes**. New children inserted into the DOM trigger the parent listener without requiring re-binding.                               |
| **Target Resolution**  | Handler is directly scoped to the node; no need to traverse up the DOM tree to locate the actionable element.                                           | Must find the interactive boundary using `.closest()`: `const btn = event.target.closest('button');` to avoid breaking when users click nested icons or text spans. |

```javascript
// Event Delegation Pattern
const list = document.querySelector("ul#task-list");

list.addEventListener("click", (event) => {
  // Handle nested clicks inside <button><span>Delete</span></button>
  const deleteBtn = event.target.closest(".delete-btn");
  if (!deleteBtn || !list.contains(deleteBtn)) return;

  const taskId = deleteBtn.dataset.id;
  deleteTask(taskId);
});
```

---

### 2. Event Capturing vs Event Bubbling

DOM event propagation occurs in three phases:

1. **Capture Phase (Trickling)**: The event travels down from `window` through ancestors to the target.
2. **Target Phase**: The event hits the actual element that triggered the interaction.
3. **Bubbling Phase**: The event propagates back up from the target through ancestors to `window`.

```text
           WINDOW
          │      ▲
Capture   │      │ Bubbling
Phase     │      │ Phase
(Down)    ▼      │ (Up)
      ┌──────────────┐
      │   Ancestor   │
      └──────┬───────┘
             │ ▲
             ▼ │
      ┌──────────────┐
      │ event.target │ (Target Phase)
      └──────────────┘

```

| Dimension            | Event Capturing (`capture: true`)                                                                                                               | Event Bubbling (`capture: false` / default)                                                                        |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **Direction**        | Top-down: `window` $\rightarrow$ `document` $\rightarrow$ `<html>` $\rightarrow$ `<body>` $\rightarrow$ `target`.                               | Bottom-up: `target` $\rightarrow$ `<body>` $\rightarrow$ `<html>` $\rightarrow$ `document` $\rightarrow$ `window`. |
| **Registration**     | `el.addEventListener('click', fn, true)` or `{ capture: true }`.                                                                                | `el.addEventListener('click', fn)` or `{ capture: false }`.                                                        |
| **Execution Order**  | Fires **before** the target element's listener executes.                                                                                        | Fires **after** the target element's listener executes.                                                            |
| **Typical Use Case** | Intercepting, auditing, or blocking events before child components process them (e.g., global analytics interceptors, outside-click detectors). | Standard event delegation, form handling, and most component-level interactions.                                   |

---

### 3. `event.target` vs `event.currentTarget`

| Dimension                     | `event.target`                                                                                         | `event.currentTarget`                                                 |
| ----------------------------- | ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| **Definition**                | The element that **dispatched** or originally initiated the event (the deepest leaf node clicked).     | The element that **currently owns the listener** being executed.      |
| **Stability across Bubbling** | Remains identical throughout the entire event propagation cycle.                                       | Changes as the event bubbles from one listening ancestor to the next. |
| **Equivalence**               | `event.target === event.currentTarget` only during the Target Phase (or when no child elements exist). | Always equals `this` inside standard (non-arrow) listener functions.  |

```html
<!-- Markup -->
<button id="card-btn">
  <svg><path d="..." /></svg>
  <span>Submit</span>
</button>
```

```javascript
document.getElementById("card-btn").addEventListener("click", (event) => {
  // If the user clicks on the SVG icon:
  console.log(event.target); // <path> or <svg> (where the pointer actually hit)
  console.log(event.currentTarget); // <button id="card-btn"> (the element listening)
});
```

---

### 4. `preventDefault()` vs `stopPropagation()`

| Dimension              | `event.preventDefault()`                                                   | `event.stopPropagation()`                                                                       |
| ---------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| **What it Stops**      | Cancels the browser's **default native action** associated with the event. | Cancels the **propagation (bubbling or capturing)** of the event through the DOM tree.          |
| **Propagation Effect** | **Does not stop bubbling**. Ancestor elements still receive the event.     | Stops ancestor handlers from hearing the event, but does **not** stop native browser behaviors. |
| **Common Scenarios**   | • Preventing page reloads on `<form>` submission.<br>                      |

<br>• Preventing navigation on `<a href="...">`.<br>

<br>• Blocking invalid characters on `<input>` keydown. | • Clicking an inside menu button without toggling the surrounding collapsible accordion/card.<br>

<br>• Preventing modal backdrop click-to-close when clicking modal body. |

> **`stopPropagation()` vs `stopImmediatePropagation()**`:
>
> - `stopPropagation()` stops ancestor listeners from firing, but other listeners registered on the _same current element_ will still execute.
> - `stopImmediatePropagation()` stops ancestor listeners **and** immediately halts execution of any subsequent listeners bound to that same node.

---

### 5. `removeEventListener()` vs `AbortController` with `signal`

#### The Legacy Pattern: `removeEventListener()`

```javascript
const handleResize = () => console.log("Resized");

// Must hold a stable, identical function reference
window.addEventListener("resize", handleResize);

// Teardown
window.removeEventListener("resize", handleResize);
```

- **Failure Modes**:
- Passing anonymous or arrow functions (`() => {}`) or `.bind(this)` directly inline makes cleanup impossible because reference equality fails.
- Cleaning up 5 different listeners requires 5 separate `removeEventListener` invocations.

#### The Modern Standard: `AbortController` + `signal`

```javascript
const controller = new AbortController();
const { signal } = controller;

// Bind multiple events using the same signal
window.addEventListener("resize", () => console.log("Resized"), { signal });
window.addEventListener("scroll", () => console.log("Scrolled"), { signal });
document.addEventListener("keydown", (e) => console.log(e.key), { signal });

// Teardown: cancels ALL listeners bound to this signal in one step
controller.abort();
```

| Dimension                   | `removeEventListener`                                                       | `AbortController` (`{ signal }`)                                                                 |
| --------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| **Reference Retention**     | Mandatory. Must retain a persistent reference to the exact function object. | Not required. Anonymous arrow functions and bound methods can be passed directly.                |
| **Multi-Listener Teardown** | Must be called individually for every registered event-target pair.         | **Atomic multi-cleanup**: One `controller.abort()` tears down all listeners sharing that signal. |
| **Cross-API Integration**   | Scoped strictly to EventTargets (`removeEventListener`).                    | Reusable across `fetch`, `setTimeout` wrappers, Web Workers, and custom asynchronous tasks.      |

### 1. Manual ARIA vs. Native Behavior

| Dimension                 | Custom Dropdown (Custom ARIA)                                                                                                                                         | Native `<select>` / `base-select`                                                                                                                |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Markup Overhead**       | Requires `role="combobox"`, `role="listbox"`, `role="option"`, `aria-expanded`, `aria-haspopup`, `aria-activedescendant` (or roving `tabIndex`), and `aria-selected`. | Zero ARIA attributes required; semantic HTML provides accessibility bindings by default.                                                         |
| **Keyboard Navigation**   | Must manually listen for `ArrowDown`, `ArrowUp`, `Home`, `End`, `Enter`, `Escape`, `Tab`, and multi-character typeahead search.                                       | Handled automatically by the browser engine, including platform-specific typeahead, page up/down cycling, and boundary traps.                    |
| **Screen Reader Nuances** | Prone to synchronization bugs (e.g., virtual focus via `aria-activedescendant` failing to announce updates in voiceover/mobile screen readers).                       | Exposes native accessibility APIs (`AXRole: AXPopUpButton` on macOS/iOS, `UIA_ComboBoxControlTypeId` on Windows) with 100% platform consistency. |
| **Form Integration**      | Requires syncing with a hidden `<input type="hidden" name="..." />` or `FormData` event interceptors to participate in native form submission.                        | Integrates directly with native `<form>` submission, `FormData`, and HTML form validation (`setCustomValidity`, `:invalid`).                     |

---

### 2. A Portal vs. Anchor Positioning

```text
Custom Portal (React / DOM Tree Splitting):
┌────────────────┐          ┌───────────────────────┐
│ React Root DOM │          │ <body> / Portal Root  │
│ ┌────────────┐ │          │ ┌───────────────────┐ │
│ │ Trigger    │─┼──────────┼─▶ Listbox Overlay   │ │ (Requires JS repositioning
│ └────────────┘ │          │ └───────────────────┘ │  on scroll/resize, rect
└────────────────┘          └───────────────────────┘  calculations, z-index hacks)

Native Anchor Positioning (CSS Engine):
┌───────────────────────────────────────────────────┐
│ DOM Tree                                          │
│ ┌───────────────────────┐                         │
│ │ Trigger               │ anchor-name: --select;  │
│ └───────────────────────┘                         │
│ ┌───────────────────────┐                         │
│ │ Listbox (Top Layer)   │ position-anchor: --select; (Engine places in Top Layer;
│ └───────────────────────┘ position-area: bottom span-right; zero JS math needed)
└───────────────────────────────────────────────────┘

```

- **DOM & Context Isolation:** Portals lift DOM nodes to document root (`document.body`) to escape parent `overflow: hidden`, `clip-path`, and stacking context traps. However, this breaks CSS inheritance (custom properties, font scaling, directional context) and complicates outside-click handling.
- **Layout Thrashing vs. Compositor Performance:** Portals rely on JavaScript layout observers (e.g., Floating UI or Popper.js calling `getBoundingClientRect()`) on window resize and parent container scroll, triggering main-thread reflows. Anchor positioning delegates coordinate alignment directly to the browser layout engine.
- **Top Layer vs. `z-index` Battles:** Portals remain inside the standard document flow, requiring arbitrary `z-index: 9999` escalations. Native popover/base-select elements project directly into the browser's native **Top Layer**, rendering above all standard document stacking contexts without `z-index` intervention.

---

### 3. Manual Value Rendering vs. `<selectedcontent>`

**Manual Value Rendering (Custom Dropdown):**

- Requires state management to map selected identifiers to display nodes:

```js
const selectedItem = items.find((i) => i.value === value);

<button type="button" className="trigger">
  {selectedItem ? (
    <span className="flex items-center gap-2">
      <selectedItem.Icon /> {selectedItem.label}
    </span>
  ) : (
    <span className="placeholder">Select an option</span>
  )}
</button>;
```

- Custom markup duplicated inside the trigger does not automatically sync if an option's inner markup changes dynamically, leading to state-sync latency or redundant renders.

**`<selectedcontent>` (`base-select` Primitive):**

- The browser clones the inner content of the active `<option>` directly into the `<selectedcontent>` outlet:

```html
<select>
  <button type="button">
    <selectedcontent></selectedcontent>
  </button>
  <datalist>
    <option value="us">
      <img src="/flags/us.svg" alt="" />
      <span>United States</span>
    </option>
    <option value="de">
      <img src="/flags/de.svg" alt="" />
      <span>Germany</span>
    </option>
  </datalist>
</select>
```

- Preserves rich markup (icons, secondary descriptions, badges) from the selected option inside the trigger without maintaining separate state or rendering duplicative React nodes.

---

### 4. A Selected Class vs. `:checked` and Native Checkmarks

**A Selected Class (`.is-selected` / `.active`):**

- Requires imperative or declarative conditional styling:

```js
<li
  role="option"
  aria-selected={isSelected}
  className={clsx("option", isSelected && "option--selected")}
>
  {label}
  {isSelected && <CheckmarkIcon aria-hidden="true" />}
</li>
```

- **Failure Modes:** Styling and state can desynchronize if `aria-selected` updates but class logic lags, or vice versa. High-contrast modes (Windows High Contrast / Forced Colors) do not recognize custom CSS classes and may strip arbitrary pseudo-elements or background SVGs used as checkmarks.

**Native `:checked` and Built-in Affordances:**

- Targets semantic CSS pseudo-classes directly:

```css
::picker(select) option:checked {
  background-color: var(--color-surface-selected);
  font-weight: 600;
}

/* Customizing or styling the browser's native checkmark indicator */
::picker(select) option::checkmark {
  content: "✓";
  color: var(--color-primary);
}
```

- Automatically harmonizes with browser accessibility trees and system forced-color modes (`ForcedColors: active`), preserving checkmark visibility and inverted color contrast without manual media-query overrides.

### 1. Architectural Overview

```text
Custom Dropdown (Radix / Headless UI / Manual ARIA)
┌────────────────────────────────────────────────────────┐
│ Virtual DOM / State Layer                              │
│  - isOpen, highlightedIndex, selectedValue, typeahead  │
│  - ResizeObserver + Scroll event listeners (JS thread) │
└──────────────────────────┬─────────────────────────────┘
                           ▼
┌────────────────────────────────────────────────────────┐
│ DOM Output: <div> / <button> + <ul> + <li>             │
│  - Synthetic focus via aria-activedescendant           │
│  - Positioned via JavaScript (Popper / Floating UI)    │
│  - Rendered inside custom React Portal at <body>       │
│  - Hidden <input type="hidden"> for FormData sync      │
└────────────────────────────────────────────────────────┘

Customizable Select (`base-select` / Native OpenUI Spec)
┌────────────────────────────────────────────────────────┐
│ Native Browser Engine (Blink / Gecko / WebKit)         │
│  - OS-level keyboard traps, typeahead, platform roles  │
│  - Compositor-driven anchor positioning (CSS engine)   │
└──────────────────────────┬─────────────────────────────┘
                           ▼
┌────────────────────────────────────────────────────────┐
│ DOM Output: <select> + <button> + <datalist>/<option>  │
│  - Native accessibility bindings (AXPopUpButton)       │
│  - Displayed directly in browser Top Layer             │
│  - Cloned inner markup via <selectedcontent>           │
│  - Native form lifecycle (:invalid, FormData, reset)   │
└────────────────────────────────────────────────────────┘

```

---

### 2. Core Technical Trade-offs

| Criterion                     | Custom Headless Dropdown                                                                                                                                                            | Native `<select>` (`base-select`)                                                                                                                                        |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Accessibility Plumbing**    | Requires explicit ARIA matrix (`combobox`, `listbox`, `option`, `aria-expanded`, `aria-activedescendant`). Mobile screen readers frequently drop dynamic live-region announcements. | Zero ARIA needed. Exposes system-level accessibility semantics directly to OS assistive APIs (`AXRole` on macOS/iOS, `UIA` on Windows).                                  |
| **Overlay Mechanics**         | Requires rendering into a DOM Portal (to break out of `overflow: hidden`) and computing bounding boxes via JS on scroll/resize (`Floating UI`).                                     | Rendered in the browser's native **Top Layer** via CSS Anchor Positioning (`position-anchor`, `position-area`). Zero main-thread coordinate calculations.                |
| **Form Lifecycle**            | Disconnected from `<form>` events. Demands manual `<input type="hidden">` syncing, manual validation integration (`reportValidity`), and custom reset event listeners.              | First-class form control. Supports native HTML constraints (`required`, pattern, `:invalid`), programmatic `setCustomValidity()`, and standard `FormData` serialization. |
| **Trigger Value Projection**  | Trigger content must be manually formatted using state lookups (e.g., `options.find(o => o.value === val).renderLabel()`).                                                          | Declarative projection via `<selectedcontent>`. The browser engine clones the rich inner HTML of the selected `<option>` directly into the trigger.                      |
| **State Styling Affordances** | Manual class binding (`.is-selected`, `.is-active`), which fails in forced colors / high-contrast modes without manual media queries.                                               | Semantic pseudo-classes and pseudo-elements: `:checked`, `::picker(select)`, and `::checkmark`. Fully integrated with OS forced-color modes.                             |
| **Cross-Browser Readiness**   | 100% stable across all modern and legacy browsers today.                                                                                                                            | Standardized under OpenUI/WHATWG; progressively rolling out in modern browsers. Requires fallback handling or polyfills for production ubiquity.                         |

---

### 3. Implementation Comparison

#### Custom Headless Dropdown (React)

```js
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useFloating, offset, flip } from "@floating-ui/react";

export function CustomSelect({ options, value, onChange, name }) {
  const [isOpen, setIsOpen] = useState(false);
  const { refs, floatingStyles } = useFloating({
    open: isOpen,
    onOpenChange: setIsOpen,
    middleware: [offset(4), flip()],
  });

  const selected = options.find((opt) => opt.value === value);

  return (
    <>
      <button
        ref={refs.setReference}
        type="button"
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        onClick={() => setIsOpen((prev) => !prev)}
        className="select-trigger"
      >
        {selected ? (
          <span className="flex items-center gap-2">
            <img src={selected.icon} alt="" className="size-4" />
            <span>{selected.label}</span>
          </span>
        ) : (
          "Select an option"
        )}
      </button>

      {/* Hidden input to participate in native form submissions */}
      <input type="hidden" name={name} value={value} />

      {isOpen &&
        createPortal(
          <ul
            ref={refs.setFloating}
            style={floatingStyles}
            role="listbox"
            tabIndex={-1}
            className="select-dropdown"
          >
            {options.map((option) => {
              const isSelected = option.value === value;
              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`select-option ${isSelected ? "is-selected" : ""}`}
                >
                  <img src={option.icon} alt="" className="size-4" />
                  <span>{option.label}</span>
                  {isSelected && (
                    <span className="checkmark" aria-hidden="true">
                      ✓
                    </span>
                  )}
                </li>
              );
            })}
          </ul>,
          document.body,
        )}
    </>
  );
}
```

#### Native Customizable Select (`base-select` syntax)

```html
<select name="country" class="custom-select">
  <button type="button">
    <!-- Browser engine mirrors the inner markup of the checked option here -->
    <selectedcontent></selectedcontent>
  </button>

  <datalist>
    <option value="in">
      <img src="/flags/in.svg" alt="" class="flag-icon" />
      <span>India</span>
    </option>
    <option value="us">
      <img src="/flags/us.svg" alt="" class="flag-icon" />
      <span>United States</span>
    </option>
    <option value="de">
      <img src="/flags/de.svg" alt="" class="flag-icon" />
      <span>Germany</span>
    </option>
  </datalist>
</select>
```

```css
/* Opt into fully stylable select picker */
select.custom-select,
select.custom-select::picker(select) {
  appearance: base-select;
}

/* Dropdown popover styles (automatically placed in browser Top Layer) */
select.custom-select::picker(select) {
  border-radius: 8px;
  border: 1px solid var(--border-color);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  padding: 4px;
}

/* Custom styling for options and checkmark pseudo-element */
select.custom-select option {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 4px;
}

select.custom-select option:checked {
  background-color: var(--color-primary-subtle);
  font-weight: 600;
}

select.custom-select option::checkmark {
  content: "✓";
  margin-left: auto;
  color: var(--color-primary);
}
```

### 1. Manual Query String vs. `URLSearchParams`

```text
Manual Template Literal:
`?q=${query}&status=${status}` ───▶ query = "C&A" ───▶ `?q=C&A&status=active`
                                                        ▲  ▲
                                            Parser sees two keys: "q=C" and "A" (corrupted)

URLSearchParams:
params.set('q', "C&A")         ───▶ `?q=C%26A&status=active` (escapes delimiters correctly)

```

- **Delimiter Injection:** Manual template string interpolation (`?q=${query}&filter=${filter}`) breaks when user input contains query delimiters (`&`, `=`, `+`, or `#`). An input like `"Tom & Jerry"` creates an extra key/value pair in your backend parser instead of a single string value.
- **Character Encoding Guarantees:** `URLSearchParams` automatically follows application/x-www-form-urlencoded rules (e.g., converting spaces to `+` or `%20`, escaping non-ASCII characters). Manual concatenation leaves unescaped Unicode or characters that break RFC 3986 compliance.
- **Leading Delimiter Ergonomics:** Manual strings require defensive logic to handle empty states (avoiding trailing `?` or `?&`), while `URLSearchParams.toString()` handles dynamic parameters cleanly and omits unnecessary separators.

---

### 2. `URLSearchParams` with an Object vs. `.append()`

- **The Object Literal Trap (Overwriting vs. Array Coercion):** Passing a plain object to `new URLSearchParams()` does not handle duplicate keys or arrays out of the box:

```typescript
// ❌ Bug: Arrays are stringified directly via Object.entries()
const params = new URLSearchParams({ tag: ["react", "node"] as any });
params.toString(); // "tag=react%2Cnode" (comma-separated string, NOT multi-key)

// ❌ Bug: Duplicate keys in object literals overwrite each other
const broken = new URLSearchParams({ tag: "react", tag: "node" });
broken.toString(); // "tag=node"
```

- **Preserving Multi-value Keys via `.append()`:** When building filters where one key holds multiple values (e.g., `?tag=react&tag=node`), you must use `.append()`:

```typescript
//  Correct: Multi-value keys preserved
const params = new URLSearchParams();
["react", "node"].forEach((tag) => params.append("tag", tag));
params.toString(); // "tag=react&tag=node"

// Reading multi-value keys:
params.getAll("tag"); // ['react', 'node']
params.get("tag"); // 'react' (only returns the first value)
```

- **Object vs. Map/Tuple Inputs:** If instantiating directly, pass an array of tuples to retain duplicate keys without chaining `.append()`:

```typescript
const params = new URLSearchParams([
  ["tag", "react"],
  ["tag", "node"],
]);
```

---

### 3. `encodeURI` vs. `encodeURIComponent`

| Method                   | Intended Scope                | Preserved Characters (Not Encoded)                                | Production Failure Scenario                                                                                                                                  |
| ------------------------ | ----------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **`encodeURI`**          | Complete URI                  | `; , / ? : @ & = + $ #` plus alphanumeric and `- _ . ! ~ * ' ( )` | Passing query parameters: if a search query contains `&`, `=`, or `+`, `encodeURI` will **not** encode them, splitting your parameter across key boundaries. |
| **`encodeURIComponent`** | Individual Query Key or Value | Alphanumeric and `- _ . ! ~ * ' ( )`                              | Passing an entire URL: it converts `:` and `/` into `%3A` and `%2F`, destroying the protocol and pathname structure.                                         |

- **The Rule of Thumb:** Use `encodeURI` only on full target strings where delimiters are structurally valid. Use `encodeURIComponent` strictly around isolated keys and individual values before manual concatenation.

---

### 4. `new URL` vs. `new URLSearchParams`

- **Scope and Structural Awareness:**
- `new URL(input, [base])` validates, parses, and exposes complete URI components: `protocol`, `hostname`, `port`, `pathname`, `search`, and `hash`. It throws a `TypeError` if given a relative path without a valid base URL.
- `new URLSearchParams(init)` operates exclusively on query string serialization and deserialization. It does not parse or validate hosts or pathnames.

- **The `?` Stripping Hazard:**

```typescript
// ❌ Bug: new URLSearchParams treats pathname/host as part of the first key
const params = new URLSearchParams("/api/search?q=term");
params.get("q"); // 'term'
params.toString(); // "%2Fapi%2Fsearch%3Fq=term" (the path became key 1)

//  Correct: new URL isolates searchParams automatically
const url = new URL("/api/search?q=term", "https://example.com");
url.searchParams.get("q"); // 'term'
url.searchParams.set("page", "2");
url.pathname; // '/api/search'
url.toString(); // "https://example.com/api/search?q=term&page=2"
```

- **Mutation Workflow:** Prefer `new URL()` whenever dealing with full endpoints or browser routes. Mutating `url.searchParams` instantly updates `url.search` and `url.href` under the hood.

---

### 5. `pushState` vs. `replaceState`

```text
User flows: Page A ──▶ Open Filter Modal ──▶ Apply Filter 1 ──▶ Apply Filter 2 ──▶ Hit Back Button

With pushState:
[Page A] ──▶ [Filter 1] ──▶ [Filter 2]
Clicking 'Back' goes: [Filter 2] ──▶ [Filter 1] (Traps user in minor state iterations)

With replaceState (Filter updates):
[Page A] ──▶ [Filter 2]
Clicking 'Back' goes: [Filter 2] ──▶ [Page A] (Clean, expected navigation)

```

- **History Stack Mutation:**
- `history.pushState(state, unused, url)` adds a brand new entry to the browser's session history stack.
- `history.replaceState(state, unused, url)` overwrites the current history entry in place without incrementing `history.length`.

- **When `pushState` Breaks UX:**
- **Debounced live search or sliders:** Pushing state on every keystroke or slider shift fills the history stack with dozens of micro-states, forcing the user to hit the browser "Back" button 30 times to return to the prior page.
- **Tab switches or transient accordions:** Generating separate history entries for trivial local UI changes makes the back button counter-intuitive.

- **Production Rule:**
- Use **`pushState`** when transitioning between distinct logical views, major category pages, or when the user explicitly expects "Back" to undo an entire discrete journey step.
- Use **`replaceState`** for search filters, sorting orders, pagination in place, URL query normalizations, or syncing transient UI state to the URL.

### 1. `requestAnimationFrame` vs. `setTimeout`

```text
Event Loop Step:
[Macrotask] ──▶ [Microtasks] ──▶ [Check Display Refresh] ──▶ [rAF Callbacks] ──▶ [Layout & Paint]
                                 ▲
                    Only runs prior to screen render (~16.67ms on 60Hz)

```

- **Execution Timing:** `requestAnimationFrame` (rAF) fires immediately before the browser calculates styles, layout, and repaints a frame. `setTimeout` fires from the general macrotask queue whenever its timer expires, completely unsynchronized with display refresh cycles.
- **Frame Jitter & Tearing:** Running visual updates inside `setTimeout` causes skipped frames or stutter. If a 10 ms timer finishes mid-frame, it forces layout recalculations out of sync with V-Sync. rAF aligns work directly to monitor refresh rates (60 Hz, 120 Hz, ProMotion).
- **Power & Background Throttling:** rAF pauses execution when a browser tab is minimized or hidden in the background, consuming zero GPU/CPU cycles. `setTimeout` continues to fire (though throttled to ~1000 ms intervals).

---

### 2. `setTimeout` vs. `setInterval`

- **Drift & Execution Overlap:** `setInterval(fn, delay)` schedules executions at fixed intervals regardless of how long `fn` takes to run. If `fn` takes longer than `delay` (e.g., an expensive compute or slow network call), invocations stack back-to-back with zero gap.
- **Predictable Cadence (Recursive Timeout):** Chained `setTimeout` calls guarantee an exact minimum delay _after_ the previous execution finishes:

```typescript
// ❌ setInterval: Can trigger consecutive executions if work takes >= 100ms
setInterval(() => {
  doHeavyWork();
}, 100);

//  Chained setTimeout: Guarantees 100ms breathing room between runs
function scheduleNext() {
  setTimeout(async () => {
    await doHeavyWork();
    scheduleNext();
  }, 100);
}
scheduleNext();
```

---

### 3. `queueMicrotask` vs. `setTimeout(fn, 0)`

- **Event Loop Priority:**
- `queueMicrotask` enqueues a callback into the **Microtask Queue** (processed immediately at the end of the current synchronous execution turn, before returning control to rendering or macrotasks).
- `setTimeout(fn, 0)` enqueues a callback into the **Macrotask Queue**, which runs on a future turn of the event loop after the current task, all pending microtasks, and any intermediate rendering cycles.

- **The 4ms HTML Spec Clamp:** Nested `setTimeout` calls beyond 5 levels are clamped to a minimum artificial delay of **4ms**. Microtasks carry no artificial delay.
- **UI Starvation Warning:** An infinite microtask loop (`function loop() { queueMicrotask(loop); }`) will freeze the page, locking out rendering, animations, and user inputs completely. An infinite `setTimeout` loop yields to the browser between iterations, allowing the UI to remain responsive.

---

### 4. `requestAnimationFrame` vs. `requestIdleCallback`

| Metric                 | `requestAnimationFrame`                                | `requestIdleCallback`                                            |
| ---------------------- | ------------------------------------------------------ | ---------------------------------------------------------------- |
| **Priority**           | High / Frame-Critical                                  | Lowest / Background                                              |
| **Target Deadline**    | Runs before the next frame paint (~16ms budget)        | Runs only when the browser has free time at the end of a frame   |
| **Typical Use Cases**  | CSS/Canvas animations, scroll interpolations, gestures | Low-priority telemetry logging, prefetching data, warming caches |
| **Time Allowance API** | Receives a high-res timestamp `DOMHighResTimeStamp`    | Exposes `deadline.timeRemaining()` and `deadline.didTimeout`     |

```typescript
// Safe idle work dispatching
requestIdleCallback(
  (deadline) => {
    while (deadline.timeRemaining() > 0 || deadline.didTimeout) {
      if (analyticsQueue.length === 0) break;
      sendTelemetry(analyticsQueue.shift());
    }
  },
  { timeout: 2000 },
); // timeout ensures it eventually runs even under heavy load
```

---

### 5. Debounce vs. Throttle

- **Debounce:** Delays execution until a period of inactivity passes. Every new trigger resets the countdown timer. Ideal for typeahead search inputs, window resize listeners, and auto-save drafts.
- **Throttle:** Enforces a maximum execution frequency. Guarantees the function fires at most once per defined time window ($X\text{ ms}$). Ideal for scroll position trackers, drag-and-drop coordinates, and game loop controllers.

```text
Incoming Events:  | | | | |                 | | |
Debounce (300ms): ------------------[Fire]  ------------[Fire]
Throttle (300ms): [Fire]--------[Fire]----  [Fire]--------

```

#### Production Implementations (TypeScript)

```typescript
/**
 * Debounce: Resets wait timer on every invocation.
 * Supports immediate (leading-edge) execution and explicit cancellation.
 */
export function debounce<T extends (...args: any[]) => void>(
  fn: T,
  wait: number,
  immediate = false,
): ((...args: Parameters<T>) => void) & { cancel: () => void } {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  const debounced = function (this: any, ...args: Parameters<T>) {
    const callNow = immediate && !timeoutId;

    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      timeoutId = null;
      if (!immediate) {
        fn.apply(this, args);
      }
    }, wait);

    if (callNow) {
      fn.apply(this, args);
    }
  };

  debounced.cancel = () => {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
  };

  return debounced;
}

/**
 * Throttle: Guarantees invocation at most once every `limit` ms.
 * Handles trailing-edge execution so final updates are never dropped.
 */
export function throttle<T extends (...args: any[]) => void>(
  fn: T,
  limit: number,
): ((...args: Parameters<T>) => void) & { cancel: () => void } {
  let inThrottle = false;
  let lastArgs: Parameters<T> | null = null;
  let lastContext: any = null;
  let timerId: ReturnType<typeof setTimeout> | null = null;

  const throttled = function (this: any, ...args: Parameters<T>) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;

      timerId = setTimeout(() => {
        inThrottle = false;
        // If calls were queued during cooldown, fire the latest state
        if (lastArgs) {
          throttled.apply(lastContext, lastArgs);
          lastArgs = null;
          lastContext = null;
        }
      }, limit);
    } else {
      lastArgs = args;
      lastContext = this;
    }
  };

  throttled.cancel = () => {
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
    inThrottle = false;
    lastArgs = null;
    lastContext = null;
  };

  return throttled;
}
```

#### Practical Usage

```typescript
// Debounce search query input (waits until user pauses typing)
const handleSearch = debounce((query: string) => {
  fetchSearchResults(query);
}, 300);

// Throttle scroll progress calculations (runs at most once every 100ms)
const handleScroll = throttle(() => {
  const scrollRatio =
    window.scrollY / (document.body.scrollHeight - window.innerHeight);
  updateProgressBar(scrollRatio);
}, 100);

// Cleanup on unmount / teardown
// handleSearch.cancel();
// handleScroll.cancel();
```

### 1. `setState(value)` vs. `setState(updater)`

- **Direct Value (`setState(nextValue)`):** Evaluates `nextValue` against the state snapshot captured in the current render pass. If multiple updates occur within the same tick or an asynchronous closure, every call reads the exact same stale value:

```js
// ❌ Stale Closure: if count is 0, both calls resolve to setScore(0 + 1)
const handleScore = () => {
  setScore(score + 1);
  setScore(score + 1); // Final count after render: 1
};
```

- **Updater Function (`setState(prev => next)`):** Pushes a pure transformation function into React's update queue. React guarantees each updater receives the most recent pending state processed from the prior updater:

```js
//  Deterministic Queue: React threads the latest return value through
const handleScore = () => {
  setScore((prev) => prev + 1);
  setScore((prev) => prev + 1); // Final count after render: 2
};
```

- **Rule of Thumb:** Use direct values for independent, declarative assignments (`setIsOpen(false)`, `setInputText(e.target.value)`). Use updaters whenever the next state depends on current state or executes inside an async boundary/interval where closures capture stale snapshots.

---

### 2. `useEffect` vs. Event Handler

```text
User Action (Click, Keypress, Submit) ──▶ Event Handler (Imperative / Side-effects with user intent)
State Change committed to DOM         ──▶ useEffect     (Declarative / Synchronizing to external systems)

```

- **Event Handlers (Causality):** Triggered by explicit user interaction. Code here knows _why_ an action happened (e.g., "the user clicked the buy button" $\rightarrow$ show a toast and fire a tracking POST).
- **`useEffect` (Synchronization):** Runs _after_ render and paint to synchronize the component with an external non-React system (e.g., establishing a WebSocket subscription, initializing a Leaflet map, syncing with browser window sizing).
- **The Antipattern:** Placing user-action logic into an effect (`useEffect(() => { if (submitted) sendData(); }, [submitted])`). This causes cascading re-renders, race conditions, and requires defensive flag variables. If code runs because the user performed a distinct action, it belongs directly in the event handler.

---

### 3. Custom Hook vs. Plain Function

| Dimension                 | Plain Utility Function                                                      | Custom Hook (`use*`)                                                                          |
| ------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| **Hook Primitives**       | Cannot call `useState`, `useEffect`, `useRef`, or `useId`.                  | Can call native and other custom hooks.                                                       |
| **Component Lifecycle**   | Runs purely as a stateless procedure; disconnected from React's fiber tree. | Bound to the calling component's fiber; participates in render cycles and cleanup lifecycles. |
| **Linter / Engine Rules** | Can be called conditionally, inside loops, or anywhere in JS code.          | Strictly governed by the Rules of Hooks (top-level only, never inside conditions or loops).   |
| **Mental Model**          | Data transformation / Pure business logic (`calculateTax(amount)`).         | State lifecycle encapsulation and reusable reactive subscriptions (`useWindowSize()`).        |

- **Decision Metric:** If your logic only operates on inputs and returns an output, write a **plain function**. Only turn it into a **custom hook** if it needs to preserve state, access React Context, read refs, or schedule effects across re-renders.

---

### 4. Suspense vs. Error Boundary

- **Suspense (Handling Pending Data):**
- Catches thrown **Promises** (or reads from a Suspense-enabled resource cache).
- Coordinates loading states declaratively, swapping children with a fallback UI while avoiding layout shifts.
- Resumes automatically once the thrown promise resolves without remounting the subtree from scratch.

- **Error Boundary (Handling Runtime Failures):**
- Catches thrown **Errors** (`throw new Error()`) that occur during rendering, in lifecycle methods, or constructors of child components.
- Implemented via class components (`componentDidCatch`, `getDerivedStateFromError`) or wrappers like `react-error-boundary`.
- Protects the application from unmounting completely (white screen) when unexpected exceptions occur.

- **Coexistence Pattern:**

```js
<ErrorBoundary fallback={<ErrorBanner />}>
  <Suspense fallback={<SkeletonLoader />}>
    <UserProfile userId={id} />
  </Suspense>
</ErrorBoundary>
```

---

### 5. Unmounting vs. `<Activity>` (Offscreen)

```text
Standard Unmount / Mount:
[Component Active] ──▶ Destroy DOM ──▶ Run Cleanups ──▶ Drop State
[Component Return] ──▶ Recreate DOM ──▶ Run Effects  ──▶ State Reset to Initial

<Activity mode="hidden"> (React Offscreen Primitives):
[Component Active] ──▶ display: none ──▶ Pause Effects ──▶ Retain State & DOM
[Component Return] ──▶ display: block ──▶ Resume Effects ──▶ Instant, Zero State Loss

```

- **Standard Unmounting (`{isOpen && <TabContent/>}`):**
- Destroys DOM elements, tears down layout trees, and discards all internal component state (scroll offsets, form inputs, local state).
- Executes all cleanup functions in `useEffect`.
- Returning to the tab requires re-instantiating state, refetching queries, and running browser layout calculations.

- **`<Activity>` (formerly React Offscreen API):**
- Hides the component visually using `display: none` without destroying its DOM nodes.
- **Preserves State & DOM:** Input fields, scroll positions, and local component states remain fully intact in memory.
- **De-prioritizes Work:** Pauses layout effects and throttles background rendering tasks inside the hidden tree so they do not steal frame budget from active UI interactions.
- **Use Case:** Multi-tab dashboards, persistent chat drawers, and step-based wizards where tearing down and rebuilding state creates poor UX.

### 1. JPEG vs. WebP

| Feature                   | JPEG                                                                             | WebP                                                                                             |
| ------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| **Compression Algorithm** | Discrete Cosine Transform (DCT); lossy only.                                     | VP8 intra-frame prediction (lossy) and LZ77/Huffman (lossless).                                  |
| **File Size Efficiency**  | Baseline standard; larger payload for equivalent visual fidelity.                | ~25–34% smaller than JPEG at comparable SSIM (Structural Similarity) quality.                    |
| **Transparency (Alpha)**  | No alpha channel support (cannot have transparent pixels).                       | Full 8-bit alpha channel support in both lossy and lossless modes.                               |
| **Browser Compatibility** | Universal across every legacy and modern client.                                 | Universal across all modern browsers; modern production default.                                 |
| **Edge Failure Mode**     | Prone to blocky 8x8 macroblock compression artifacts around text or sharp edges. | Tends toward slight blurring at extreme compression rather than high-contrast pixelated ringing. |

---

### 2. SVG vs. PNG

- **SVG (Vector / XML DOM):**
- **Resolution Independence:** Infinitely scalable via mathematical primitives (paths, lines, polygons) without loss of sharpness or increase in file weight.
- **Runtime Control & CSS:** Exposes DOM nodes that accept CSS variables, fill styling, theme changes (dark/light mode), and JavaScript interactions.
- **Ideal Scope:** Icons, company logotypes, UI geometric accents, and simple line charts.
- **Performance Trap:** Embedding heavy complex paths (e.g., highly detailed artwork or thousands of geometric coordinates) causes high CPU DOM parsing and layout costs.

- **PNG (Raster / Lossless Bitmap):**
- **Pixel Fixed:** Bounded by discrete pixel dimensions ($W \times H$). Scaling upwards causes visible pixelation.
- **Photographic Lossless Detail:** Encodes exact color fidelity with lossless alpha transparency.
- **Ideal Scope:** Screenshots containing sharp text, UI mockups where vector paths are unviable, or raster artwork requiring crisp pixel boundaries.

---

### 3. `<img>` vs. `<picture>`

```html
<img /> (Resolution Switching / Same Crop, Different Displays):
<img
  srcset="avatar-1x.webp 1x, avatar-2x.webp 2x"
  src="avatar-1x.jpg"
  alt="User avatar"
/>

<picture>
  (Art Direction / Content Cropping / Format Fallbacks):
  <picture>
    <!-- Format Negotiation -->
    <source type="image/avif" srcset="hero.avif" />
    <source type="image/webp" srcset="hero.webp" />

    <!-- Art Direction (Different crop for mobile screens) -->
    <source media="(max-width: 640px)" srcset="hero-mobile-square.jpg" />

    <!-- Fallback / Layout Anchor -->
    <img
      src="hero-desktop-landscape.jpg"
      alt="Conference Banner"
      width="1200"
      height="600"
    />
  </picture>
</picture>
```

- **`<img>`:** The universal base anchor for any image. It handles simple resolution switching via `srcset` and `sizes` (letting the browser choose the best density based on viewport and DPR).
- **`<picture>`:** A wrapper wrapper element that enables:

1. **Art Direction:** Serving entirely different crops or aspect ratios across viewport breakpoints (e.g., tight square crop on mobile, panoramic banner on desktop).
2. **Format Negotiation:** Progressively serving modern formats (`image/avif`, `image/webp`) with fallback to standard raster (`image/jpeg`).

- **Critical Architectural Detail:** The nested `<img>` is not optional—it provides the actual DOM rendering element, sets aspect-ratio dimensions (`width`/`height`), and handles accessibility (`alt`).

---

### 4. `object-fit: cover` vs. `object-fit: contain`

```text
Container: 200px x 200px (1:1 Square)
Image:     400px x 200px (2:1 Rectangle)

object-fit: cover
┌──────────────────┐
│  [Visible Area]  │ (Edges clipped off horizontally;
│  fills box 100%  │  zero letterboxing; aspect ratio preserved)
└──────────────────┘

object-fit: contain
┌──────────────────┐
│░░░░░░░░░░░░░░░░░░│ (Pillarboxed / Letterboxed with empty space;
├──────────────────┤  entire image visible; aspect ratio preserved)
│   Entire Image   │
├──────────────────┤
│░░░░░░░░░░░░░░░░░░│
└──────────────────┘

```

- **`cover`:** Scales the image while preserving its aspect ratio until the entire content box is filled. If proportions mismatch, the image is clipped along the excess axis. Standard choice for card thumbnails, avatar avatars, and full-screen backgrounds.
- **`contain`:** Scales the image while preserving its aspect ratio until the entire asset fits inside the content box without clipping. Leaves letterboxing (empty margins) if dimensions do not match. Standard choice for product showcases, brand logos, and document previews where zero pixel cropping is acceptable.

---

### 5. `loading="lazy"` vs. `loading="eager"`

- **`loading="lazy"`:**
- Defers network requests until the image reaches a calculated distance threshold from the user's active viewport.
- Preserves network bandwidth and memory footprint on initial page payload.
- **Production Pitfall:** Placing `loading="lazy"` on the Largest Contentful Paint (LCP) element (such as hero images) directly damages Core Web Vitals, delaying asset discovery by waiting for the rendering engine to calculate layout bounds.

- **`loading="eager"`:**
- Instructs the browser engine and preload scanner to dispatch network fetch requests immediately upon discovering the tag, regardless of where the element resides relative to the viewport.
- **LCP Best Practice:** Pair `loading="eager"` with `fetchpriority="high"` for primary hero assets to maximize LCP throughput:

```html
<!-- High-priority Hero (LCP candidate): Eagerly loaded and prioritized -->
<img
  src="/assets/hero.webp"
  alt="Dashboard Hero"
  width="1200"
  height="600"
  loading="eager"
  fetchpriority="high"
  decoding="async"
/>

<!-- Below-the-fold content: Lazy loaded to conserve main-thread and network bandwidth -->
<img
  src="/assets/testimonial-avatar.webp"
  alt="Customer Reviewer"
  width="64"
  height="64"
  loading="lazy"
  decoding="async"
/>
```

### 1. `disabled` vs. `readonly`

| Characteristic          | `disabled`                                                                               | `readonly`                                                                            |
| ----------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| **User Editing**        | Blocked. Control cannot receive user keystrokes.                                         | Blocked. Value cannot be modified.                                                    |
| **Focus & Selection**   | Removed from the tab sequence (`tabIndex = -1`); text cannot be highlighted or selected. | Fully focusable via keyboard/mouse; text can be selected and copied to the clipboard. |
| **Form Submission**     | **Omitted** from `FormData` and native form serialization payloads.                      | **Included** in `FormData` and native form payloads.                                  |
| **Applicable Elements** | Universal across `<button>`, `<input>`, `<select>`, `<textarea>`, `<fieldset>`.          | Strictly for text entry controls (`<input type="text                                  |
| **CSS Pseudo-classes**  | Matches `:disabled`.                                                                     | Matches `:read-only` (and `:enabled`).                                                |

- **Production Pitfall:** Using `disabled` on a form input whose value still needs to reach your backend payload (e.g., an uneditable Account ID). When submitted, `disabled` drops the field completely, forcing developers into redundant hidden input workarounds.

---

### 2. `placeholder` vs. `<label>`

- **`<label>` (Identity & Semantics):**
- Provides the accessible name for assistive technology (`accName`). Screen readers announce the label upon control focus.
- Extends the hit target area: clicking the `<label>` automatically transfers focus to its linked `<input>` (via `for`/`id` or nesting).
- Persists on screen at all times, preserving cognitive orientation.

- **`placeholder` (Transient Formatting Hint):**
- Disappears the instant the user starts typing, depriving users of context if they need to verify what the field asks for.
- Defaults to low-contrast styling (violating WCAG 1.4.3 minimum 4.5:1 ratio without explicit CSS overrides).
- Inconsistent screen reader support: many assistive tools omit placeholders once a field contains a value.

- **Accessibility Rule:** A placeholder is never a substitute for a label. Use `<label>` to declare _what_ the field is (`"Card Expiry"`), and `placeholder` only to demonstrate _format_ (`"MM/YY"`).

---

### 3. `<button>` vs. Clickable `<div>`

```js
Native <button>:
- role="button" automatically declared in accessibility tree
- Focusable by default (tabIndex = 0)
- Triggers on Enter AND Space keys
- Native form submit/reset triggers (<button type="submit">)
- Browser-native active styling and forced-colors support

Clickable <div onClick={...}>:
- role="generic" (invisible to screen readers as an actionable item)
- Not focusable (skipped in keyboard tab order)
- Space and Enter keys do NOTHING unless manually listened for
- Must manually prevent default Space-bar page scrolling

```

- **Keyboard Emulation Cost:** To turn a `<div>` into an accessible button equivalent, you must manually implement:

```js
// What a native <button> gives you in 0 lines:
<div
  role="button"
  tabIndex={0}
  onClick={handleClick}
  onKeyDown={(e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault(); // Prevent Space from scrolling down the page
      handleClick();
    }
  }}
>
  Submit
</div>
```

- **Form Context:** An unadorned `<button>` defaults to `type="submit"` inside a `<form>`, automatically triggering form validation and submission. A `<div>` never integrates with the form lifecycle.

---

### 4. `input` vs. `change` Events

- **`input` (Real-time Value Mutation):**
- Fires synchronously on every atomic value modification: every keystroke, speech-to-text input, drag-and-drop text drop, and autofill paste.
- Ideal for character counters, typeahead filtering, password strength meters, and real-time input masking.

- **`change` (Committed Mutation):**
- For text inputs: fires only when the element **loses focus (blurs)** _and_ its value has changed since receiving focus.
- For checkboxes, radio buttons, and `<select>` controls: fires immediately upon user selection.
- Ideal for coarse field validation, sending single-field patch requests on blur, or resetting downstream dirty state.

---

### 5. `:focus` vs. `:focus-visible`

```text
Mouse / Pointer Click:
- :focus         ──▶ Matches (Shows outline ring on mouse click)
- :focus-visible ──▶ Ignored (Suppresses outline ring for mouse users)

Keyboard Tab:
- :focus         ──▶ Matches
- :focus-visible ──▶ Matches (Displays visible focus indicator for navigation)

```

- **`:focus`:**
- Matches whenever an element holds focus, regardless of the input modality (mouse click, touch tap, screen reader traversal, or keyboard `Tab`).
- Often leads developers to apply `outline: none`, creating severe accessibility barriers for keyboard users because focus indicators disappear globally.

- **`:focus-visible`:**
- Applies browser heuristics to evaluate _how_ focus was initiated. It displays outlines only when keyboard navigation is detected or when an input naturally requires typing (like `<input type="text">`).
- Keeps the UI free of focus rings on mouse clicks while guaranteeing compliant, visible focus rings for keyboard and switch-device navigation.

```css
/* ❌ Anti-pattern: Destroys keyboard navigation */
button:focus {
  outline: none;
}

/*  Production Standard: Accessible without visual noise for mouse clicks */
button:focus {
  outline: none; /* Safe only when paired with :focus-visible */
}

button:focus-visible {
  outline: 2px solid var(--focus-ring-color);
  outline-offset: 2px;
}
```

### 1. `querySelectorAll` vs. `getElementsByClassName`

| Feature                 | `querySelectorAll('.item')`                                                              | `getElementsByClassName('item')`                                                     |
| ----------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **Return Type**         | Static `NodeList`                                                                        | Live `HTMLCollection`                                                                |
| **Liveness Behavior**   | Snapshot in time. Adding/removing matching DOM nodes later **does not** update the list. | Live reference. Mutating the DOM instantly updates the collection and its `.length`. |
| **Supported Selectors** | Any valid CSS selector (`.a.b`, `div > p`, `[data-val]`).                                | Class names only (space-separated for AND matches).                                  |
| **Array Utilities**     | Has built-in `.forEach()`.                                                               | No `.forEach()`; must convert via `Array.from()` to iterate with array methods.      |
| **Performance**         | Slightly higher parsing overhead per invocation.                                         | Faster direct lookups against the engine's internal class index.                     |

- **The Infinite Loop Trap:** Because `getElementsByClassName` returns a live collection, mutating elements within a standard loop changes its index and length dynamically:

```javascript
const cards = document.getElementsByClassName("card");
// ⚠️ Mutating classes inside this loop shifts elements and corrupts iteration indices:
for (let i = 0; i < cards.length; i++) {
  cards[i].classList.remove("card"); // cards.length drops immediately!
}
```

---

### 2. `innerHTML` vs. `textContent`

- **`innerHTML` (HTML Parser Invocation):**
- Parses strings into full DOM elements, processing HTML tags and entities.
- **Security Vulnerability:** Exposes applications to Cross-Site Scripting (XSS) if unsanitized user-generated strings are assigned.
- **Performance Cost:** Destroys and completely re-creates child DOM trees, invalidating existing event listeners and triggering HTML parser pipelines.

- **`textContent` (Raw String Assignment):**
- Reads or sets raw text inside a node and all of its descendants, treating markup tags literally (e.g., `<b>hi</b>` renders as text, not bold).
- **Safe by Default:** Immune to script injection; requires zero HTML parser overhead.
- Preserves line breaks and ignores CSS layout (unlike `innerText`, which forces an expensive synchronous layout/reflow calculation to check visibility and formatting).

---

### 3. `children` vs. `childNodes`

```html
<div>
  <!-- A comment -->
  Hello World
  <span>Item</span>
</div>

childNodes (Length = 5): [0] TextNode ("\n ") [1] Comment (" A comment ") [2]
TextNode ("\n Hello World\n ") [3] HTMLElement (<span
  >) [4] TextNode ("\n") children (Length = 1): [0] HTMLElement (<span
    >)
  </span></span
>
```

- **`children`:** Returns an `HTMLCollection` containing **only Element nodes** (`nodeType === 1`). Whitespace, line breaks, text nodes, and HTML comments are completely excluded.
- **`childNodes`:** Returns a `NodeList` containing **every type of DOM node**: Elements, `TextNode` (including unintentional whitespace between tags), `Comment` nodes, and `DocumentType`.
- **Rule of Thumb:** Use `children` when traversing and manipulating layout structures. Use `childNodes` only when building text processors, rich-text markdown editors, or AST parsers where raw text and comments must be preserved.

---

### 4. `append` vs. `appendChild`

| Method             | `target.append(...)`                                                   | `target.appendChild(node)`                          |
| ------------------ | ---------------------------------------------------------------------- | --------------------------------------------------- |
| **Accepted Types** | DOM Nodes **and** plain DOMStrings (converts strings to `Text` nodes). | Strictly DOM Nodes (throws `TypeError` on strings). |
| **Argument Count** | Variadic (accepts multiple comma-separated nodes/strings).             | Single node only.                                   |
| **Return Value**   | `undefined`                                                            | The appended child `Node`.                          |
| **Origin**         | Modern DOM Level 4 standard (`Element` / `DocumentFragment`).          | Legacy DOM Level 1 standard (`Node`).               |

```javascript
const parent = document.createElement("div");
const child = document.createElement("span");

// append accepts multiple nodes and strings at once:
parent.append(child, "Plain text", document.createElement("em"));

// appendChild requires individual, node-only calls:
parent.appendChild(child);
// parent.appendChild("Plain text"); // ❌ Uncaught TypeError: Failed to execute 'appendChild'
```

---

### 5. `element.style` vs. `getComputedStyle(element)`

```html
HTML:
<div class="box" style="color: red;"></div>
CSS: .box { width: 100px; padding: 10px; } element.style.color ──▶ "red"
element.style.width ──▶ "" (Blank! Not set in inline style attribute)
getComputedStyle(el).width ──▶ "100px" (Resolved CSS Cascade)
```

- **`element.style` (Inline Styles Only):**
- Reads and writes _exclusively_ to the element's inline `style=""` attribute.
- Returns an empty string `""` for any CSS rule defined in external stylesheets, `<style>` tags, or default browser user-agent sheets.
- **Mutable:** Used to imperatively apply or remove styles (`element.style.transform = 'translateY(10px)'`).

- **`getComputedStyle(element)` (The CSS Cascade Truth):**
- Traverses the entire CSS cascade, stylesheets, inheritance, and user-agent defaults to return a read-only `CSSStyleDeclaration`.
- Always resolves values to absolute, computed formats (e.g., converts relative units like `rem`, `vw`, and percentages to absolute `px`, and color names to `rgb(...)`).
- **Performance Warning:** Calling `getComputedStyle()` forces the browser engine to perform an immediate synchronous layout calculation (reflow) if DOM/CSS mutations are pending, leading to layout thrashing if used inside animation loops.

### 1. `display: none` vs. `visibility: hidden`

| Characteristic           | `display: none`                                                                        | `visibility: hidden` |
| ------------------------ | -------------------------------------------------------------------------------------- | -------------------- |
| **Render Tree & Layout** | Stripped from the Render Tree completely; occupies **zero geometric space** on screen. |

| Retained in the Render Tree as an **empty box**; preserves original width, height, and flow position.

|
| **Accessibility Tree** | Omitted from the accessibility tree; inaccessible to screen readers and keyboard tab navigation. | Inaccessible to assistive tech by default, but child nodes can override this. |
| **Inheritance & Children** | Absolute override: children cannot un-hide themselves. | CSS-inherited: a child can set `visibility: visible` and render even if its parent is hidden. |
| **Transitions / Animations** | Cannot be smoothly animated (discrete property). | Supports smooth transitions (e.g., interpolating `visibility` with a delay alongside `opacity`). |

---

### 2. `box-sizing: content-box` vs. `box-sizing: border-box`

```text
content-box (W = 100px, P = 10px, B = 2px):
┌─── 2px border ────────────────────────────┐
│   ┌─── 10px padding ──────────────────┐   │
│   │   [Content: 100px]                │   │
│   └─── Total Rendered Width = 124px ──┘   │
└───────────────────────────────────────────┘

border-box (W = 100px, P = 10px, B = 2px):
┌─── 2px border ────────────────────────┐
│   ┌─── 10px padding ──────────────┐   │
│   │   [Content: 76px]             │   │
│   └── Total Rendered Width = 100px ───┘
└───────────────────────────────────────┘

```

- **`content-box` (Browser Default):**
- `width` and `height` apply **only** to the content area.
- Adding `padding` and `border` increases the element's actual rendered footprint:

$$\text{Rendered Width} = \text{width} + \text{padding-left} + \text{padding-right} + \text{border-left} + \text{border-right}$$

- Unpredictable for responsive layouts; setting `width: 50%` with `padding: 16px` will overflow parent containers.

- **`border-box` (Production Standard):**
- `width` and `height` define the **outermost boundary** of the box (including content, padding, and border).
- The browser automatically shrinks the internal content space to absorb padding and borders:

$$\text{Inner Content Width} = \text{width} - (\text{padding} + \text{border})$$

- Makes responsive grids and component composition mathematically deterministic.

---

### 3. `position: relative` vs. `position: absolute`

- **`position: relative`:**
- **In-Flow:** The element remains in the normal document layout; surrounding siblings behave as if it never moved.
- Offsets (`top`, `left`, `right`, `bottom`) visually shift the rendered element relative to its **original static position** without affecting neighboring nodes.
- Establishes a **containing block** (coordinate anchor) and stacking context for nested absolute children.

- **`position: absolute`:**
- **Out-of-Flow:** Completely removed from normal document flow; surrounding elements collapse into the vacated space.
- Offsets position the element relative to its **nearest positioned ancestor** (any ancestor where `position` is not `static`, or an ancestor establishing a formatting context via `transform`, `filter`, or `contain`).
- If no positioned ancestor exists, it positions relative to the Initial Containing Block (the viewport).

---

### 4. `:is()` vs. `:where()`

```css
/* Specifying identical targets */
:is(header, main, footer) p {
  color: blue;
}
:where(header, main, footer) p {
  color: blue;
}
```

- **Specificity Score:**
- **`:is()` takes the highest specificity** of the arguments inside its selector list.
  `:is(#header, .nav)` always resolves to an ID-level specificity $(1, 0, 0)$, even when matching `.nav`.
- **`:where()` has ZERO specificity $(0, 0, 0)$**, regardless of how many IDs, classes, or attributes are passed into it.

- **Primary Use Case:**
- Use `:is()` for DRY selector grouping in application code where you want standard cascade priority.
- Use `:where()` in CSS resets, design-system base layers, and utility libraries so consumers can easily override styles with a single basic class without triggering specificity wars.

---

### 5. `em` vs. `rem`

- **`rem` (Root EM):**
- Relative strictly to the `font-size` of the **root element** (`<html>`).
- Predictable and uniform across the entire DOM tree: if `html` is `16px`, `1rem` is universally `16px` anywhere on the page.
- Standard choice for spacing scales (`margin`, `padding`), layout widths, and base typography hierarchies.

- **`em`:**
- When used on `font-size`: relative to the `font-size` of its **immediate parent element**.
- When used on other properties (`padding`, `width`, `margin`): relative to the **computed `font-size` of the current element itself**.
- **The Compounding Problem:** Nesting elements using `em` font sizes compounds exponentially (`1.2em` inside `1.2em` inside `1.2em` becomes $1.2^3 = 1.728\times$).
- **Ideal Scope:** Self-scaling UI components. Adding `padding: 0.5em 1em` to a button ensures its internal padding scales automatically if you change only that button's `font-size` (e.g., small, medium, large variants).

---

### 6. `overflow: hidden` vs. `overflow: clip`

| Dimension                       | `overflow: hidden`                                                                                                       | `overflow: clip`                                                                                                                        |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| **Scroll Container Creation**   | **Yes.** Creates a programmatic scroll container (`isScrollContainer = true`).                                           | **No.** Completely eliminates programmatic and user-driven scrolling.                                                                   |
| **Programmatic Scrolling**      | Can still be scrolled via JavaScript (`element.scrollTop = 100`, `scrollIntoView()`) or URL hash targeting.              | Strictly locks scroll offsets; `element.scrollTop` is permanently fixed at `0`.                                                         |
| **Scroll Performance Overhead** | Allocates internal scroll state and composite scroll-boundary overhead in the browser engine.                            | Purely clips overflow content at the paint phase; zero scroll container bookkeeping.                                                    |
| **Directional Independence**    | Dependent axes: setting `overflow-x: hidden` forces `overflow-y` to default to `auto` or `scroll` if not explicitly set. | Supports clean single-axis clipping via `overflow-x: clip` without altering `overflow-y`.                                               |
| **Clip Boundary Control**       | Strictly clips to the padding box.                                                                                       | Can be paired with `overflow-clip-margin` to allow overflow to expand a specified distance past the padding/border box before clipping. |

### 1. High-Level Architecture & Protocol Stack

```text
Server-Sent Events (SSE)           WebSockets (WS)                   WebTransport (WT)
┌─────────────────────────┐       ┌─────────────────────────┐       ┌─────────────────────────┐
│ Text Event Streams      │       │ Full-Duplex Framing     │       │ Bidirectional Streams   │
│ (id, event, data)       │       │ (Binary & UTF-8 Text)   │       │ & Unreliable Datagrams  │
├─────────────────────────┤       ├─────────────────────────┤       ├─────────────────────────┤
│ HTTP/1.1 or HTTP/2      │       │ WS Protocol (RFC 6455)  │       │ HTTP/3                  │
├─────────────────────────┤       ├─────────────────────────┤       ├─────────────────────────┤
│ TCP + TLS               │       │ TCP + TLS               │       │ QUIC (UDP) + TLS 1.3    │
└─────────────────────────┘       └─────────────────────────┘       └─────────────────────────┘

```

---

### 2. Deep Technical Comparison

| Dimension                       | Server-Sent Events (SSE)                                                                                      | WebSockets (WS)                                                                                   | WebTransport (WT)                                                                                                  |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **Directionality**              | **Unidirectional** (Server $\rightarrow$ Client only). Client uses separate HTTP POST/fetch for upstream.     | **Bidirectional** (Full-duplex). Client and server can push messages at any time.                 | **Bidirectional** (Full-duplex) with multi-stream multiplexing.                                                    |
| **Transport Protocol**          | Standard HTTP (HTTP/1.1 chunked or HTTP/2 stream).                                                            | TCP with an initial HTTP 101 Switching Protocols upgrade handshake.                               | **QUIC over UDP** (HTTP/3 transport framework).                                                                    |
| **Data Framing**                | UTF-8 plain text only (`text/event-stream`). Binary requires Base64 serialization.                            | UTF-8 text and raw Binary frames (`ArrayBuffer`, `Blob`).                                         | Binary-first via Streams (`ReadableStream`/`WritableStream`) and Datagrams.                                        |
| **Head-of-Line (HoL) Blocking** | Blocked at TCP layer (mitigated logically if running over HTTP/2).                                            | **Subject to TCP HoL blocking**: one dropped packet stalls all in-flight messages.                | **Zero HoL blocking**: Independent QUIC streams fail or stall independently.                                       |
| **Delivery Guarantees**         | Reliable, in-order delivery via TCP.                                                                          | Reliable, in-order delivery via TCP.                                                              | **Hybrid**: Reliable ordered/unordered streams **OR** unreliable, unordered datagrams (UDP semantics).             |
| **Auto-reconnection**           | **Built-in native support**. Automatically retries and sends `Last-Event-ID` header.                          | None. Must implement manual heartbeat (ping/pong) and exponential backoff retry.                  | None built-in at protocol level. Must manage connection state in application logic.                                |
| **Proxy & Firewall Traversal**  | **Seamless**. Uses standard HTTP ports (80/443), works with existing load balancers and CDNs.                 | Can be blocked or prematurely terminated by corporate firewalls, reverse proxies, and VPNs.       | Requires UDP/QUIC (port 443) support; falls back or fails if strict firewalls block UDP.                           |
| **Multiplexing**                | Multiplexed natively over a single connection under HTTP/2. (H1 has a 6-connection per-domain browser limit). | Independent TCP connections per socket; no native multiplexing across different logical channels. | Native QUIC multiplexing: can spin up hundreds of transient bidirectional/unidirectional streams over 1 handshake. |

---

### 3. Under the Hood: When to Choose Which

#### Choose Server-Sent Events (SSE) when

- **Your flow is strictly or mostly downstream:** Real-time AI chat completions / LLM token streaming, dashboard metrics, stock tickers, order status updates, sports live scores.
- **Infrastructure simplicity is critical:** SSE runs over standard HTTP. It preserves authentication headers (`Authorization`, custom tokens via `fetch` streaming), traverses reverse proxies (NGINX, Cloudflare, AWS ALB) without special protocol upgrades, and handles network dropouts with zero client-side reconnection code:

```typescript
// SSE Client
const eventSource = new EventSource("/api/v1/metrics");
eventSource.onmessage = (event) =>
  console.log("Update:", JSON.parse(event.data));
eventSource.onerror = () => console.log("Browser auto-reconnecting...");
```

#### Choose WebSockets when

- **You need low-latency, bidirectional textual/binary interaction:** Collaborative whiteboards (Figma-like canvases), real-time multiplayer chat applications, multiplayer cursor syncing, or legacy environments where UDP/QUIC is blocked.
- **Broad compatibility is required today:** WebSocket (RFC 6455) is universally supported by every modern browser, runtime (Node.js, Deno, Bun), and API gateway.

```typescript
// WebSocket Client
const socket = new WebSocket("wss://api.example.com/socket");
socket.onopen = () =>
  socket.send(JSON.stringify({ type: "SUBSCRIBE", channel: "room-1" }));
socket.onmessage = (event) => console.log("Message:", event.data);
```

#### Choose WebTransport when

- **You require raw throughput, media streaming, or gaming:** Cloud gaming, real-time audio/video processing, IoT sensor arrays, or high-cadence state synchronization where dropped packets should be discarded rather than stalling downstream frames.
- **You need unreliable datagrams (UDP):** If a packet arriving 100ms late is useless (e.g., player position at $t=12$), WebTransport datagrams drop the packet instantly without TCP retransmission delays.
- **You need multiple concurrent streams without connection overhead:** You can open an ephemeral unidirectional stream for an image upload, another for metadata, and send player coordinates over unreliable datagrams—all sharing a single QUIC connection.

```typescript
// WebTransport Client (Modern browsers over HTTP/3)
const transport = new WebTransport("https://api.example.com:443/wt");
await transport.ready;

// 1. Unreliable Datagrams (Loss-tolerant, lowest latency)
const writer = transport.datagrams.writable.getWriter();
writer.write(
  new Uint8Array([
    /* player x, y, z coordinates */
  ]),
);

// 2. Reliable Stream (Loss-intolerant, ordered)
const stream = await transport.createBidirectionalStream();
// stream.writable and stream.readable standard Web Streams
```

---

### 4. Decision Matrix

```text
Is communication unidirectional (Server -> Client)?
├── YES ──▶ Use Server-Sent Events (SSE)
│           (Zero connection overhead, built-in retry, HTTP/2 multiplexed, AI token streaming standard)
└── NO  ──▶ Do you need unreliable datagrams (UDP), multi-stream isolation, or sub-frame gaming latency?
            ├── YES ──▶ Use WebTransport (HTTP/3 / QUIC)
            └── NO  ──▶ Use WebSockets (TCP RFC 6455)
                        (Universal browser/server support, mature gateway ecosystem)

```

Because browsers fail silently on resource-hint mismatches, suboptimal choices don't throw console errors—they quietly degrade metrics like Largest Contentful Paint (LCP) and Interaction to Next Paint (INP).

---

### 1. Script Execution: `async` vs `defer`

Both fetch scripts in the background without blocking the HTML parser. The difference lies strictly in **execution timing** and **execution order**.

```js
[HTML Parsing]  ===============> [Paused] ======> [Complete]
Normal Script:                    [Fetch + Exec]

async:          ====== [Fetch] === [Exec] ======>
defer:          ====== [Fetch] =================> [Exec]

```

- **`async`**: Executes the millisecond it finishes downloading, pausing HTML parsing right where it stands.
- **Order:** Unpredictable (whichever script finishes downloading first executes first).
- **Use for:** Completely independent third-party scripts that don't touch the DOM or depend on other scripts (e.g., Google Analytics, ad tags, tracking pixels).

- **`defer`**: Executes only **after** the HTML document is fully parsed, right before `DOMContentLoaded`.
- **Order:** Preserved according to appearance in the document.
- **Use for:** Essential application code that needs the complete DOM or depends on other scripts (e.g., UI libraries, component bundles).

---

### 2. Resource Speculation: `preload` vs `prefetch`

Both tell the browser to grab a file ahead of the standard parser queue, but for fundamentally different navigation cycles.

```html
<!-- Current navigation -->
<link
  rel="preload"
  href="/fonts/inter.woff2"
  as="font"
  type="font/woff2"
  crossorigin
/>

<!-- Future navigation -->
<link rel="prefetch" href="/js/checkout-chunk.js" as="script" />
```

- **`preload` (Current Page):** High-priority declarative fetch. It forces the browser to request a critical asset needed for the **current** page before the parser discovers it (e.g., web fonts in CSS, hero images inside CSS backgrounds, critical CSS chunks).
- _Trap:_ Preloading resources that aren't consumed within ~3 seconds of page load triggers a browser console warning about unused preloaded resources.

- **`prefetch` (Next Page):** Low-priority fetch executed during browser idle time. It downloads an asset needed for a **subsequent** user navigation and stores it in the HTTP cache.
- _Trap:_ Consumes the user's data plan on mobile for pages they might never visit.

---

### 3. Loading Strategy: `lazy` vs `eager`

Controls when browsers instantiate a network request for media and iframes relative to the viewport.

- **`loading="eager"` (Default):** Fetches the resource immediately, regardless of where it sits on the page.
- **Use for:** Above-the-fold media, specifically the **LCP candidate**.

- **`loading="lazy"`:** Defers downloading the resource until it reaches a calculated distance from the viewport (via internal browser IntersectionObserver heuristics).
- _Trap:_ Putting `loading="lazy"` on an above-the-fold hero image destroys LCP by adding an unnecessary delay while layout is calculated.

---

### 4. Connection Setup: `preconnect` vs `dns-prefetch`

Eliminates network latency to critical cross-origin servers by establishing handshakes before requests are dispatched.

```text
DNS Lookup -> TCP Handshake -> TLS Negotiation
[----------------- preconnect -----------------]
[-- dns-prefetch --]

```

- **`dns-prefetch`:** Resolves only the domain name to an IP address (DNS lookup). It is cheap, low-overhead, and has virtually universal browser support.
- **`preconnect`:** Performs the full round-trip handshake: DNS lookup + TCP handshake + TLS negotiation.
- _Trap:_ Sockets take up server/client resources. If the browser opens a `preconnect` socket and doesn't send a request through it within ~10 seconds, the browser closes the socket, wasting CPU and bandwidth. Limit `preconnect` to 2–3 origins maximum.

---

### 5. Prioritization: `fetchpriority="high"` vs `auto` (Default)

The browser automatically computes initial priority based on asset type (CSS/fonts = high/very high; images/sub-resources = low/lowest). `fetchpriority` nudges this heuristic.

```html
<!-- Elevates a low-priority image into a high-priority network tier -->
<img src="/hero.webp" fetchpriority="high" alt="Hero banner" />
```

- **Default (`auto`):** The browser uses its internal priority matrix. An `<img>` tag initially starts at `Low` priority until layout completes and confirms it sits inside the initial viewport, at which point it shifts to `High`.
- **`fetchpriority="high"`:** Tells the browser to skip the wait and assign `High` priority immediately during early HTML scanning.
- **Use for:** Above-the-fold hero images or critical API fetches (`fetch(url, { priority: 'high' })`).
- _Trap:_ Marking more than 1–2 elements as `high` crowds out critical CSS and parser-blocking JavaScript, nullifying the optimization.

---

### Comparison & Selection Matrix

| Directive                  | Target Page | Browser Action                   | Primary Metric Impact | Common Misuse                                 |
| -------------------------- | ----------- | -------------------------------- | --------------------- | --------------------------------------------- |
| **`defer`**                | Current     | Fetch parallel, exec after DOM   | **INP / TBT**         | Using on standalone trackers                  |
| **`async`**                | Current     | Fetch parallel, exec immediately | **INP / TBT**         | Breaking script dependency chains             |
| **`preload`**              | Current     | Mandatory early fetch            | **LCP**               | Preloading non-critical resources             |
| **`prefetch`**             | Future      | Idle low-priority fetch          | **Next-page LCP**     | Prefetching on metered connections            |
| **`preconnect`**           | Current     | DNS + TCP + TLS handshake        | **LCP / FCP**         | Adding >3 external origins                    |
| **`dns-prefetch`**         | Current     | DNS lookup only                  | **FCP**               | Using when `preconnect` is already configured |
| **`fetchpriority="high"`** | Current     | Elevate priority in queue        | **LCP**               | Applying to multiple images on the page       |
| **`loading="lazy"`**       | Current     | Defer until near viewport        | **Data savings**      | Applying to the LCP hero element              |
