# Module 1: Event Foundations & Registration

DOM Events

A comprehensive, lesson-by-lesson technical breakdown of all **28 lessons** in *"Your Ultimate Guide to Understanding DOM Events"*.

---

## Module 1: Event Foundations & Registration

### 1. Introduction to the DOM Events Course

DOM Events are the browser's mechanism for signaling that something has occurred—whether triggered by user interaction (clicks, keystrokes, touches), browser state changes (`DOMContentLoaded`, `resize`), or programmatic scripts. Mastering DOM events requires understanding both the high-level APIs and the underlying DOM Event Specification (WHATWG) that dictates timing, propagation, and memory management.

### 2. High-Level DOM Events Concepts

An event architecture relies on three core building blocks:

* **EventTarget:** Any object capable of receiving events and holding listeners (`Element`, `Document`, `Window`, `XMLHttpRequest`, `AbortSignal`).
* **Event:** An object representing the occurrence, carrying metadata (type, target, coordinates, timestamps).
* **Event Listener (Handler):** A callback function (or an object implementing `{ handleEvent(e) {} }`) invoked when a specific event type reaches an `EventTarget`.

### 3. Listen to Events using HTML Attribute Event Handlers

Inline handlers embed JavaScript directly inside HTML attributes prefixed with `on` (e.g., `onclick`).

```html
<button onclick="console.log(event.type, this.tagName)">Click Me</button>

```

* **How the browser compiles it:** The browser wraps the attribute string inside a dynamically generated function with a special scope chain:

```js
function(event) {
  with(document) {
    with(this.form || {}) { // if inside a <form>
      with(this) {
        // your attribute string runs here
      }
    }
  }
}

```

* **Downsides:** Violates separation of concerns, fails under strict Content Security Policies (`unsafe-inline`), causes scope pollution via `with()`, and only supports one handler per event type.

### 4. Listen to Events using Object Property Event Handlers

DOM elements expose `on<event>` IDL properties directly on the JavaScript object.

```js
const btn = document.querySelector('button');
btn.onclick = function(event) {
  console.log('Clicked!', this === btn); // true
};
// Remove by setting to null:
btn.onclick = null;

```

* **Limitation:** Because it is a standard object property, assigning a second function overwrites the first. It also cannot listen during the **capturing phase** (it always fires during target/bubbling).

### 5. Relationship Between HTML Attribute and Object Property Event Handlers

HTML attributes and DOM object properties point to the **same underlying single-slot listener**:

1. Setting an HTML attribute (`<div onclick="fn1()">`) automatically compiles and populates `div.onclick`.
2. Overwriting `div.onclick = fn2` replaces the compiled attribute handler.
3. Calling `div.getAttribute('onclick')` still returns the original HTML string `"fn1()"`, even though `div.onclick` now executes `fn2`.
4. Setting `div.onclick = null` removes the active listener, while the HTML attribute remains in the DOM markup unless removed via `removeAttribute()`.

### 6. Add an Event Listener with `addEventListener`

`target.addEventListener(type, listener, options)` is the modern, flexible standard.

```js
btn.addEventListener('click', handleClick, {
  capture: false, // true = capturing phase; false (default) = bubbling phase
  once: true,     // auto-removes listener after firing once
  passive: false, // true = guarantees preventDefault() will never be called
  signal: abortController.signal // ties listener lifecycle to an AbortController
});

```

* **Key advantages:** Supports multiple listeners of the same type on one element, supports capturing phase, offers lifecycle options (`once`, `signal`), and accepts object listeners (`{ handleEvent(e) {} }`).
* **Deduplication rule:** Adding the exact same function reference with the exact same `capture` boolean twice is ignored by the browser.

### 7. Remove an Event Listener with `removeEventListener`

Removes a previously registered listener.

```js
function onClick(e) { /* ... */ }
btn.addEventListener('click', onClick, true);

// Must match type, exact function reference, AND capture flag:
btn.removeEventListener('click', onClick, true); // Works
btn.removeEventListener('click', onClick, false); // Fails! Capture mismatch

```

* **Anonymous functions** (`() => {}`) cannot be removed via `removeEventListener` because you lack a reference to the function instance. Using `AbortController` (`controller.abort()`) solves this by removing all associated listeners at once—even anonymous ones.

### 8. Choose an Event Listener Mechanism

| Mechanism              | Multiple Listeners | Capturing Phase | CSP Safe | Use Case                                         |
| ---------------------- | ------------------ | --------------- | -------- | ------------------------------------------------ |
| **HTML Attribute**     | No                 | No              | No       | Legacy code, quick throwaway prototypes          |
| **Object Property**    | No                 | No              | Yes      | Simple scripts guaranteeing single-owner control |
| **`addEventListener`** | Yes                | Yes             | Yes      | **Default choice** for all production apps       |

---

## Module 2: Propagation & Execution Order

### 9. The Execution Order of Event Listeners

When an event fires on a nested element, it travels through the DOM tree in **three phases** (defined by `event.eventPhase`):

1. **Capturing Phase (`eventPhase === 1`):** Travels downward from `window` → `document` → `<html>` → `<body>` → parent elements, stopping just above the target. Only listeners registered with `capture: true` fire here.
2. **Target Phase (`eventPhase === 2`):** The event arrives at `event.target`.
3. **Bubbling Phase (`eventPhase === 3`):** Travels upward from parent elements → `<body>` → `<html>` → `document` → `window`. Only listeners registered with `capture: false` (default) fire here. *(Note: Not all events bubble—e.g., `focus`, `blur`, `scroll`, `mouseenter`, `mouseleave` do not bubble).*

### 10. The Execution Order of Event Listeners in the Target Phase

A common misconception is that capturing listeners always fire before bubbling listeners on the target itself. **In the Target Phase (`event.target === event.currentTarget`), listeners execute strictly in registration order**, regardless of whether `capture` was set to `true` or `false`:

```js
// If button is clicked directly:
button.addEventListener('click', () => console.log('1: bubble'), false);
button.addEventListener('click', () => console.log('2: capture'), true);
// Output: "1: bubble", then "2: capture"

```

*(Note: On ancestor elements during Phases 1 and 3, all capturing listeners fire before any bubbling listeners).*

### 11. The Event Object

Every listener receives an `Event` instance (or subclass like `MouseEvent`, `KeyboardEvent`, `PointerEvent`). Essential properties:

* `event.target`: The deepest element that originated the event.
* `event.currentTarget`: The element whose listener is currently executing (`this` in non-arrow functions). Becomes `null` once dispatch finishes!
* `event.type`: String name of the event (e.g., `'click'`).
* `event.isTrusted`: `true` if generated by real user/browser action; `false` if dispatched via JS (`dispatchEvent`).
* `event.bubbles` / `event.cancelable`: Booleans indicating propagation and cancellation capabilities.
* `event.timeStamp`: High-resolution `DOMHighResTimeStamp` (in milliseconds) of when the event was created.

### 12. Log Events to the Console

When logging an `Event` object asynchronously or expanding it later in Chrome DevTools, properties like `currentTarget` will show `null` and `eventPhase` will show `0` because the object mutates as dispatch completes.

* **Best practices for debugging:**
* Log specific properties synchronously: `console.log({ target: e.target, currentTarget: e.currentTarget, phase: e.eventPhase })`.
* Use Chrome DevTools' `monitorEvents(element, 'mouse')` in the console to stream live events without modifying source code.

---

## Module 3: Controlling Event Flow & Delegation

### 13. Cancel Events

`event.preventDefault()` cancels the browser's built-in default action for an event (e.g., following an `<a>` link, submitting a `<form>`, typing a character on `keydown`, opening a context menu).

* Only works if `event.cancelable === true`.
* Sets `event.defaultPrevented = true`.
* Does **not** stop event propagation—the event still bubbles up the DOM.
* Returning `false` works **only** in HTML attribute or object property handlers (`el.onclick = () => false`), never in `addEventListener`.

### 14. Cancel Bespoke Events

When creating custom events (`new CustomEvent(...)`), `cancelable` defaults to `false`. To allow listeners to cancel a custom workflow:

```js
const event = new CustomEvent('item:delete', { cancelable: true });
const notCancelled = element.dispatchEvent(event); // returns false if preventDefault() was called

if (notCancelled) {
  performDeletion();
}

```

Inside any listener, calling `event.preventDefault()` flips `event.defaultPrevented` to `true` and causes `dispatchEvent()` to return `false`.

### 15. Stop Events

Two methods halt event traversal through the DOM tree:

* `event.stopPropagation()`: Finishes running all remaining listeners on the **current element**, then prevents the event from moving to the next element in the capturing or bubbling path.
* `event.stopImmediatePropagation()`: Immediately halts propagation **and** prevents any subsequent listeners attached to the **same element** from firing.

### 16. The Event Delegation Pattern

Instead of attaching listeners to hundreds of dynamic child items, attach a single listener to a stable common ancestor and leverage **bubbling** + `event.target.closest()`:

```js
const todoList = document.querySelector('#todo-list');

todoList.addEventListener('click', (event) => {
  const deleteBtn = event.target.closest('[data-action="delete"]');
  if (!deleteBtn || !todoList.contains(deleteBtn)) return;

  const item = deleteBtn.closest('li');
  item.remove();
});

```

* **Benefits:** Near-zero memory overhead, automatic support for dynamically added/removed DOM nodes, and faster initial page setup.

---

## Module 4: Synthetic Events & Dispatch Internals

### 17. Create and Dispatch Synthetic Events

Programmatically create and fire events using `Event` or `CustomEvent` constructors:

```js
const customEvt = new CustomEvent('cart:updated', {
  bubbles: true,       // default: false
  cancelable: true,    // default: false
  composed: false,     // true allows crossing Shadow DOM boundaries
  detail: { count: 3 } // custom payload (CustomEvent only)
});

element.dispatchEvent(customEvt);

```

* Synthetic events have `event.isTrusted === false` and generally do not trigger native browser default actions (e.g., dispatching a synthetic `click` on an `<input type="file">` will not open the OS file picker).

### 18. Deprecated Event Creation Mechanisms

Before ES6 constructors, events were created via a verbose 3-step factory pattern:

```js
// Deprecated — do not use in modern code:
const evt = document.createEvent('MouseEvents');
evt.initMouseEvent('click', true, true, window, 0, 0, 0, 0, 0, false, false, false, false, 0, null);
element.dispatchEvent(evt);

```

`document.createEvent()` and `initEvent()` / `initMouseEvent()` / `initCustomEvent()` are deprecated in the DOM standard and kept solely for backward compatibility.

### 19. Events are Dispatched Synchronously

Calling `element.dispatchEvent(event)` executes the entire capturing, target, and bubbling lifecycle **synchronously on the current call stack**:

```js
console.log('1: Before dispatch');
btn.addEventListener('click', () => console.log('2: Inside listener'));
btn.dispatchEvent(new Event('click'));
console.log('3: After dispatch');
// Output: 1 -> 2 -> 3

```

* Native helper methods like `btn.click()` and `input.focus()` also trigger synchronous event dispatch.

### 20. Add and Remove Event Listeners while an Event is Dispatching

According to the WHATWG DOM specification, when an event reaches an `EventTarget`, the browser snapshots the list of listeners on that target for that phase:

* **Removing a listener** on the current target during dispatch takes effect **immediately**—if a listener later in the queue is removed by an earlier listener, it will **not** run.
* **Adding a new listener** to the **current target** during the same phase will **not** fire during that dispatch cycle (because the target's listener snapshot was already taken). However, adding a listener to an **ancestor** that hasn't been reached yet in the bubbling phase **will** fire when the event bubbles up to it.

---

## Module 5: Event Loop, Performance & Quirks

### 21. DOM Events and the Event Loop

User-initiated events (like a physical mouse click) are queued by the browser as **Tasks (Macrotasks)** on the Event Loop:

1. Browser picks one UI event task from the task queue.
2. Runs all capturing, target, and bubbling listeners synchronously to completion.
3. Flushes the entire **Microtask Queue** (`Promise.then`, `queueMicrotask`).
4. Updates rendering (style, layout, paint) if a frame is due (~16.6ms at 60Hz).
5. Picks the next task from the queue.

### 22. DOM Events and Microtasks

There is a critical timing difference between **real user clicks** and **scripted `btn.click()**`:

* **Real User Click:** Each listener runs as part of a top-level task. When Listener 1 finishes, the JavaScript call stack becomes empty, so **microtasks queued by Listener 1 execute BEFORE Listener 2 runs**.
* **Programmatic `btn.click()`:** `btn.click()` is on the call stack beneath both listeners. Because the JS stack is **not empty** between Listener 1 and Listener 2, **both listeners execute first, and all microtasks flush afterward**.

```js
btn.addEventListener('click', () => {
  Promise.resolve().then(() => console.log('Microtask 1'));
  console.log('Listener 1');
});
btn.addEventListener('click', () => console.log('Listener 2'));

// Real user click output:   Listener 1 -> Microtask 1 -> Listener 2
// btn.click() output:       Listener 1 -> Listener 2 -> Microtask 1

```

### 23. Improve Scroll Performance with Passive Event Listeners

Browsers run scrolling on a separate compositor thread for smooth 60–120fps performance. However, if a page attaches a `touchstart` or `wheel` listener, the browser must pause scrolling and wait for the main thread to finish running the JS handler just in case it calls `event.preventDefault()`—causing scroll jank.

* Passing `{ passive: true }` tells the browser: *"This listener will never call `preventDefault()`."*
* The compositor thread can scroll immediately without waiting on JavaScript. Calling `preventDefault()` inside a passive listener is ignored and logs a console warning.

### 24. Default Passive Values on the Body Element

To eliminate widespread mobile scroll lag across legacy websites, modern browsers changed the default value of `passive` from `false` to `true` for **`touchstart`, `touchmove`, `wheel`, and `mousewheel**` when registered on root-level targets:**`window`, `document`, `document.documentElement` (`<html>`), and `document.body**`.

* On regular child elements (like a `<div>`), `passive` still defaults to `false`. To cancel scrolling on `document` or `body`, you must explicitly pass `{ passive: false }`.

### 25. Synchronous and Asynchronous Events (Ordered and Unordered Events)

* **Synchronous Events:** Fired immediately inside an algorithm while state is changing (e.g., `focus`/`blur` during `.focus()`, `DOMNodeRemoved`, or `dispatchEvent()`).
* **Asynchronous Events:** Queued as tasks on the event loop after an external operation finishes (e.g., `load`, `error`, `fetch` progress, `IndexedDB` success).
* **Ordered vs. Unordered:** Events from the same source follow guaranteed sequences (e.g., `pointerdown` → `mousedown` → `pointerup` → `mouseup` → `click`; or `keydown` → `beforeinput` → `input` → `keyup`), whereas events from independent sources (e.g., two separate image `load` events or network requests) arrive in non-deterministic order.

### 26. Window Reflecting Body Element Event Handlers

For historical reasons (HTML4 backward compatibility), certain `on*` event handler attributes placed on `<body>` or `<frameset>` are actually forwarded ("reflected") onto the **`window` object** rather than the `<body>` element itself:

* Examples include: `onload`, `onerror`, `onresize`, `onscroll`, `onhashchange`, `onpopstate`, `onstorage`, `ononline`, `onoffline`, `onbeforeunload`, `onunload`.
* Writing `<body onload="init()">` sets `window.onload`—meaning `document.body.onload === window.onload` is `true`, and the handler listens at the `window` level. Standard interaction events like `onclick` or `onkeydown` remain attached to `document.body`.

---

## Module 6: DevTools Debugging

### 27. Debug and Inspect Event Listeners with Chrome Developer Tools

* **Elements → Event Listeners Panel:** Select any DOM node to inspect all active listeners, view their exact source file/line number, toggle **Ancestors** to see inherited bubbling/capturing handlers, and inspect the **Framework Listeners** checkbox (which resolves React/Vue wrapper functions back to your actual component code).
* **Console Utilities API:**
* `getEventListeners(node)` returns an object mapping event types to arrays of listener descriptors (`{ listener, useCapture, passive, once }`).
* `monitorEvents(node, ['click', 'keydown'])` / `unmonitorEvents(node)` logs live events to the console.

### 28. Debug Event Listener Performance with Chrome Developer Tools

* **Performance Panel (Flame Chart):** Record an interaction to spot long tasks triggered by event handlers (marked with red triangles) and identify forced synchronous layouts (layout thrashing) inside `scroll`, `mousemove`, or `resize` listeners.
* **Rendering Drawer → Scrolling Performance Issues:** Highlights elements with non-passive touch/wheel listeners (`Repaints` / `Scroll-blocking event listeners`) directly on the viewport so you can locate scroll bottlenecks immediately.

---

Build an interactive DOM Event Propagation visualizer showing Capturing, Target, and Bubbling phases with stopPropagation and preventDefault toggles.

I will now generate the complete, interactive **DOM Event Propagation Visualizer** application as a single HTML file.

This visualizer incorporates:

* An interactive **Nested DOM Hierarchy** (`window` → `document` → `grandparent` → `parent` → `target`).
* Visual step-by-step animations for all **3 DOM Event Phases** (Capturing, Target, and Bubbling).
* A per-node control matrix for `addEventListener` options, `stopPropagation()`, `stopImmediatePropagation()`, `preventDefault()`, and **Target Phase Registration Order** (demonstrating Lesson 10).
* A real-time **Live Event Object Inspector** (tracking `currentTarget`, `eventPhase`, `defaultPrevented`, etc.).
* A chronological **Execution Log & Timeline** with presets for quick scenario testing.

<!DOCTYPE html>
<html lang="en" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DOM Event Propagation Visualizer</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Google Fonts: Inter & JetBrains Mono -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
    <!-- FontAwesome Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        mono: ['JetBrains Mono', 'monospace'],
                    },
                    colors: {
                        capture: {
                            DEFAULT: '#f59e0b',
                            light: '#fbbf24',
                            dark: '#b45309',
                            bg: 'rgba(245, 158, 11, 0.12)'
                        },
                        target: {
                            DEFAULT: '#a855f7',
                            light: '#c084fc',
                            dark: '#7e22ce',
                            bg: 'rgba(168, 85, 247, 0.15)'
                        },
                        bubble: {
                            DEFAULT: '#06b6d4',
                            light: '#38bdf8',
                            dark: '#0e7490',
                            bg: 'rgba(6, 182, 212, 0.12)'
                        },
                        stopped: {
                            DEFAULT: '#f43f5e',
                            light: '#fb7185',
                            dark: '#be123c',
                            bg: 'rgba(244, 63, 94, 0.18)'
                        }
                    },
                    keyframes: {
                        pulseGlow: {
                            '0%, 100%': { opacity: 1, transform: 'scale(1)' },
                            '50%': { opacity: 0.85, transform: 'scale(1.02)' }
                        },
                        waveDown: {
                            '0%': { transform: 'translateY(-10px)', opacity: 0 },
                            '50%': { opacity: 1 },
                            '100%': { transform: 'translateY(10px)', opacity: 0 }
                        }
                    },
                    animation: {
                        'pulse-glow': 'pulseGlow 1.5s ease-in-out infinite',
                        'wave-down': 'waveDown 1s linear infinite'
                    }
                }
            }
        }
    </script>

    <style>
        /* Custom scrollbar styling for logs and control matrix */
        ::-webkit-scrollbar {
            width: 6px;
            height: 6px;
        }
        ::-webkit-scrollbar-track {
            background: #0f172a;
        }
        ::-webkit-scrollbar-thumb {
            background: #334155;
            border-radius: 3px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #475569;
        }

        .dom-node {
            transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .dom-node.active-capture {
            border-color: #f59e0b !important;
            box-shadow: 0 0 20px rgba(245, 158, 11, 0.4), inset 0 0 15px rgba(245, 158, 11, 0.15);
            background-color: rgba(245, 158, 11, 0.08) !important;
        }

        .dom-node.active-target {
            border-color: #c084fc !important;
            box-shadow: 0 0 25px rgba(168, 85, 247, 0.5), inset 0 0 20px rgba(168, 85, 247, 0.2);
            background-color: rgba(168, 85, 247, 0.12) !important;
        }

        .dom-node.active-bubble {
            border-color: #38bdf8 !important;
            box-shadow: 0 0 20px rgba(6, 182, 212, 0.4), inset 0 0 15px rgba(6, 182, 212, 0.15);
            background-color: rgba(6, 182, 212, 0.08) !important;
        }

        .dom-node.active-stopped {
            border-color: #f43f5e !important;
            box-shadow: 0 0 25px rgba(244, 63, 94, 0.6), inset 0 0 20px rgba(244, 63, 94, 0.2);
            background-color: rgba(244, 63, 94, 0.15) !important;
        }
    </style>
</head>
<body class="bg-slate-950 text-slate-100 font-sans min-h-screen flex flex-col antialiased selection:bg-purple-500 selection:text-white">

    <!-- Top Navigation Header -->
    <header class="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-cyan-500 to-amber-400 flex items-center justify-center text-slate-950 font-black text-xl shadow-lg shadow-purple-500/20">
                    <i class="fa-solid fa-diagram-project"></i>
                </div>
                <div>
                    <h1 class="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                        DOM Event Propagation Visualizer
                        <span class="text-xs font-normal px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">WHATWG Standard</span>
                    </h1>
                    <p class="text-xs text-slate-400">Interactive visual guide to Capturing, Target, Bubbling, & Event Handlers</p>
                </div>
            </div>

            <!-- Quick Preset Scenarios Bar -->
            <div class="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
                <span class="text-xs font-medium text-slate-400 uppercase tracking-wider whitespace-nowrap"><i class="fa-solid fa-wand-magic-sparkles mr-1"></i> Presets:</span>
                <button onclick="applyPreset('default')" class="px-2.5 py-1 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition flex items-center gap-1.5 whitespace-nowrap">
                    <i class="fa-solid fa-rotate-left text-slate-400"></i> Full Propagation
                </button>
                <button onclick="applyPreset('stop-capture')" class="px-2.5 py-1 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 transition flex items-center gap-1.5 whitespace-nowrap">
                    <i class="fa-solid fa-hand-stop text-amber-400"></i> Stop (Capture)
                </button>
                <button onclick="applyPreset('stop-bubble')" class="px-2.5 py-1 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/30 transition flex items-center gap-1.5 whitespace-nowrap">
                    <i class="fa-solid fa-circle-stop text-cyan-400"></i> Stop (Bubble)
                </button>
                <button onclick="applyPreset('prevent-default')" class="px-2.5 py-1 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-300 border border-rose-500/30 transition flex items-center gap-1.5 whitespace-nowrap">
                    <i class="fa-solid fa-ban text-rose-400"></i> Prevent Default
                </button>
                <button onclick="applyPreset('target-order')" class="px-2.5 py-1 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-purple-300 border border-purple-500/30 transition flex items-center gap-1.5 whitespace-nowrap">
                    <i class="fa-solid fa-arrows-up-down text-purple-400"></i> Target Phase Order
                </button>
            </div>
        </div>
    </header>

    <!-- Main Container -->
    <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">

        <!-- LEFT COLUMN: DOM Visualizer + Controls (7 cols) -->
        <div class="lg:col-span-7 flex flex-col gap-6">

            <!-- Card 1: Playback & Trigger Toolbar -->
            <section class="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <!-- Playback controls -->
                <div class="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
                    <button id="btnPlayPause" onclick="togglePlayPause()" class="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm shadow-lg shadow-purple-600/30 transition flex items-center gap-2">
                        <i id="playIcon" class="fa-solid fa-play"></i> <span id="playText">Auto Play</span>
                    </button>
                    <button id="btnStep" onclick="stepNext()" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm border border-slate-700 transition flex items-center gap-2 font-medium">
                        <i class="fa-solid fa-forward-step text-cyan-400"></i> Step
                    </button>
                    <button onclick="replayEvent()" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm border border-slate-700 transition flex items-center gap-2 font-medium">
                        <i class="fa-solid fa-rotate-right text-amber-400"></i> Replay
                    </button>
                </div>

                <!-- Speed Slider & Indicator -->
                <div class="flex items-center gap-3 w-full sm:w-auto bg-slate-950/60 px-3.5 py-2 rounded-xl border border-slate-800">
                    <i class="fa-solid fa-gauge text-slate-400 text-xs"></i>
                    <label for="speedRange" class="text-xs text-slate-400 font-medium">Speed:</label>
                    <input type="range" id="speedRange" min="200" max="2000" step="100" value="900" oninput="updateSpeedLabel()" class="w-24 accent-purple-500 cursor-pointer">
                    <span id="speedLabel" class="text-xs font-mono text-purple-400 min-w-[55px] text-right">0.9s / step</span>
                </div>
            </section>

            <!-- Card 2: Interactive Nested DOM Visualizer Tree -->
            <section class="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden flex flex-col">
                <div class="flex items-center justify-between mb-4">
                    <h2 class="text-sm font-bold tracking-wide uppercase text-slate-300 flex items-center gap-2">
                        <i class="fa-solid fa-sitemap text-purple-400"></i> Interactive DOM Tree Hierarchy
                    </h2>
                    <span class="text-xs text-slate-400 italic">Click any box to trigger a simulated DOM event</span>
                </div>

                <!-- Nested Hierarchy Container -->
                <div class="space-y-3">

                    <!-- NODE: window -->
                    <div id="node-window" class="dom-node rounded-2xl border-2 border-slate-700/80 bg-slate-950/60 p-3 relative cursor-pointer hover:border-slate-500 transition" onclick="triggerNodeClick('window', event)">
                        <div class="flex items-center justify-between mb-2">
                            <span class="text-xs font-mono font-bold text-amber-400 flex items-center gap-1.5">
                                <i class="fa-regular fa-window-maximize"></i> window
                            </span>
                            <div class="flex items-center gap-2 text-[11px]" id="badges-window">
                                <span class="px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">Phase: Idle</span>
                            </div>
                        </div>

                        <!-- NODE: document -->
                        <div id="node-document" class="dom-node rounded-xl border-2 border-slate-700/80 bg-slate-900/80 p-3 relative cursor-pointer hover:border-slate-500 transition" onclick="triggerNodeClick('document', event)">
                            <div class="flex items-center justify-between mb-2">
                                <span class="text-xs font-mono font-bold text-cyan-400 flex items-center gap-1.5">
                                    <i class="fa-solid fa-file-code"></i> document
                                </span>
                                <div class="flex items-center gap-2 text-[11px]" id="badges-document">
                                    <span class="px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">Phase: Idle</span>
                                </div>
                            </div>

                            <!-- NODE: grandparent -->
                            <div id="node-grandparent" class="dom-node rounded-lg border-2 border-slate-700/80 bg-slate-950/80 p-3 relative cursor-pointer hover:border-slate-500 transition" onclick="triggerNodeClick('grandparent', event)">
                                <div class="flex items-center justify-between mb-2">
                                    <span class="text-xs font-mono font-bold text-slate-300 flex items-center gap-1.5">
                                        <i class="fa-regular fa-square"></i> div#grandparent
                                    </span>
                                    <div class="flex items-center gap-2 text-[11px]" id="badges-grandparent">
                                        <span class="px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">Phase: Idle</span>
                                    </div>
                                </div>

                                <!-- NODE: parent -->
                                <div id="node-parent" class="dom-node rounded-md border-2 border-slate-700/80 bg-slate-900/90 p-3 relative cursor-pointer hover:border-slate-500 transition" onclick="triggerNodeClick('parent', event)">
                                    <div class="flex items-center justify-between mb-2">
                                        <span class="text-xs font-mono font-bold text-slate-300 flex items-center gap-1.5">
                                            <i class="fa-regular fa-folder"></i> div#parent
                                        </span>
                                        <div class="flex items-center gap-2 text-[11px]" id="badges-parent">
                                            <span class="px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">Phase: Idle</span>
                                        </div>
                                    </div>

                                    <!-- NODE: target (Link) -->
                                    <div id="node-target" class="dom-node rounded-md border-2 border-purple-500/50 bg-purple-950/30 p-4 relative cursor-pointer hover:border-purple-400 transition flex flex-col sm:flex-row items-center justify-between gap-3" onclick="triggerNodeClick('target', event)">
                                        <div class="flex items-center gap-2">
                                            <div class="w-8 h-8 rounded-lg bg-purple-600/30 border border-purple-400/40 flex items-center justify-center text-purple-300">
                                                <i class="fa-solid fa-link text-sm"></i>
                                            </div>
                                            <div>
                                                <span class="text-xs font-mono font-bold text-purple-300 block">a#target (Target Element)</span>
                                                <span class="text-[11px] text-slate-400">Click to dispatch event & test default link navigation</span>
                                            </div>
                                        </div>
                                        <div class="flex items-center gap-2 text-[11px]" id="badges-target">
                                            <span class="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-semibold">event.target</span>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Phase Legend Footer -->
                <div class="mt-4 pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs gap-3">
                    <div class="flex items-center gap-4">
                        <span class="flex items-center gap-1.5 text-amber-400 font-medium">
                            <span class="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block animate-pulse"></span> 1. Capturing Phase
                        </span>
                        <span class="flex items-center gap-1.5 text-purple-400 font-medium">
                            <span class="w-2.5 h-2.5 rounded-full bg-purple-400 inline-block animate-pulse"></span> 2. Target Phase
                        </span>
                        <span class="flex items-center gap-1.5 text-cyan-400 font-medium">
                            <span class="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block animate-pulse"></span> 3. Bubbling Phase
                        </span>
                    </div>
                    <span class="text-slate-400 italic text-[11px]">Event propagation path updates in real-time</span>
                </div>
            </section>

            <!-- Card 3: Per-Node Listener & Control Matrix -->
            <section class="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col">
                <div class="flex items-center justify-between mb-4">
                    <h2 class="text-sm font-bold tracking-wide uppercase text-slate-300 flex items-center gap-2">
                        <i class="fa-solid fa-sliders text-cyan-400"></i> Event Listener Config & Flags
                    </h2>
                    <span class="text-xs text-slate-400">Configure parameters for each node</span>
                </div>

                <!-- Tabs to select Node -->
                <div class="flex border-b border-slate-800 mb-4 gap-1 overflow-x-auto" id="nodeTabContainer">
                    <!-- Dynamic tabs built in JS -->
                </div>

                <!-- Node Controls Form -->
                <div id="nodeControlPanel" class="space-y-4">
                    <!-- Controls dynamically injected per tab selection -->
                </div>

                <!-- Special Callout for Lesson 10 (Target Phase Registration Order) -->
                <div class="mt-5 p-3.5 rounded-xl bg-purple-950/30 border border-purple-500/20 flex items-start gap-3 text-xs">
                    <i class="fa-solid fa-lightbulb text-purple-400 text-sm mt-0.5"></i>
                    <div>
                        <strong class="text-purple-300 block font-semibold mb-0.5">Lesson 10 Insight: Target Phase Execution Order</strong>
                        <p class="text-slate-400 leading-relaxed">
                            When the event reaches <code class="text-purple-300">event.target</code>, listeners execute strictly in <strong>registration order</strong>, regardless of whether <code class="text-purple-300">capture</code> was set to <code class="text-purple-300">true</code> or <code class="text-purple-300">false</code>! You can toggle registration order on the target node above.
                        </p>
                    </div>
                </div>
            </section>

        </div>

        <!-- RIGHT COLUMN: Live Event Object Inspector & Timeline Log (5 cols) -->
        <div class="lg:col-span-5 flex flex-col gap-6">

            <!-- Card 1: Live Event Object Inspector -->
            <section class="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col">
                <div class="flex items-center justify-between mb-3 border-b border-slate-800 pb-3">
                    <h2 class="text-sm font-bold tracking-wide uppercase text-slate-300 flex items-center gap-2">
                        <i class="fa-solid fa-bug text-amber-400"></i> Live Event Object Inspector
                    </h2>
                    <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700" id="inspectorStatus">
                        State: Active Step
                    </span>
                </div>

                <!-- DevTools style code inspector -->
                <div class="font-mono text-xs bg-slate-950 rounded-xl p-4 border border-slate-800 space-y-2 text-slate-300 shadow-inner">
                    <div class="flex justify-between border-b border-slate-800/80 pb-1.5">
                        <span class="text-slate-400">event.type:</span>
                        <span class="text-emerald-400 font-semibold" id="insp-type">'click'</span>
                    </div>
                    <div class="flex justify-between border-b border-slate-800/80 pb-1.5">
                        <span class="text-slate-400">event.eventPhase:</span>
                        <span id="insp-phase" class="font-bold text-amber-400">0 (NONE)</span>
                    </div>
                    <div class="flex justify-between border-b border-slate-800/80 pb-1.5">
                        <span class="text-slate-400">event.target:</span>
                        <span class="text-purple-300 font-semibold truncate max-w-[200px]" id="insp-target">a#target</span>
                    </div>
                    <div class="flex justify-between border-b border-slate-800/80 pb-1.5">
                        <span class="text-slate-400">event.currentTarget:</span>
                        <span class="text-cyan-300 font-semibold truncate max-w-[200px]" id="insp-currentTarget">null</span>
                    </div>
                    <div class="flex justify-between border-b border-slate-800/80 pb-1.5">
                        <span class="text-slate-400">event.bubbles:</span>
                        <span class="text-emerald-400 font-semibold" id="insp-bubbles">true</span>
                    </div>
                    <div class="flex justify-between border-b border-slate-800/80 pb-1.5">
                        <span class="text-slate-400">event.cancelable:</span>
                        <span class="text-emerald-400 font-semibold" id="insp-cancelable">true</span>
                    </div>
                    <div class="flex justify-between border-b border-slate-800/80 pb-1.5">
                        <span class="text-slate-400">event.defaultPrevented:</span>
                        <span class="font-semibold" id="insp-defaultPrevented">false</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-slate-400">event.isTrusted:</span>
                        <span class="text-emerald-400 font-semibold" id="insp-isTrusted">true</span>
                    </div>
                </div>
            </section>

            <!-- Card 2: Execution Timeline & Console Log -->
            <section class="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex-1 flex flex-col min-h-[420px]">
                <div class="flex items-center justify-between mb-3 border-b border-slate-800 pb-3">
                    <h2 class="text-sm font-bold tracking-wide uppercase text-slate-300 flex items-center gap-2">
                        <i class="fa-solid fa-terminal text-cyan-400"></i> Execution Timeline & Console Log
                    </h2>
                    <button onclick="clearConsoleLog()" class="text-xs text-slate-400 hover:text-white transition flex items-center gap-1">
                        <i class="fa-solid fa-trash-can"></i> Clear
                    </button>
                </div>

                <!-- Log List -->
                <div id="executionLog" class="flex-1 bg-slate-950 rounded-xl p-3 border border-slate-800 font-mono text-xs overflow-y-auto max-h-[380px] space-y-2">
                    <!-- Logs injected dynamically -->
                </div>

                <!-- Default Action Result Banner -->
                <div id="defaultActionBanner" class="mt-4 p-3 rounded-xl border text-xs font-semibold flex items-center justify-between bg-slate-950 border-slate-800 text-slate-400">
                    <span class="flex items-center gap-2">
                        <i class="fa-solid fa-circle-info text-slate-400"></i> Status: Ready for event trigger
                    </span>
                    <span class="text-[11px] font-mono text-slate-400">click target to run</span>
                </div>
            </section>

        </div>

    </main>

    <!-- Footer -->
    <footer class="border-t border-slate-800 py-4 text-center text-xs text-slate-400 bg-slate-900/50">
        <p>DOM Event Propagation Visualizer &bull; Demonstrating WHATWG DOM Specification Rules</p>
    </footer>

    <!-- JavaScript Application Logic -->
    <script>
        /**
         * State Model
         */
        const nodesList = ['window', 'document', 'grandparent', 'parent', 'target'];
        let activeTab = 'target';

        // Per-node listener configuration
        const nodeConfig = {
            window: {
                captureEnabled: true,
                bubbleEnabled: true,
                stopPropCapture: false,
                stopPropBubble: false,
                stopImmediatePropCapture: false,
                stopImmediatePropBubble: false,
                preventDefaultCapture: false,
                preventDefaultBubble: false
            },
            document: {
                captureEnabled: true,
                bubbleEnabled: true,
                stopPropCapture: false,
                stopPropBubble: false,
                stopImmediatePropCapture: false,
                stopImmediatePropBubble: false,
                preventDefaultCapture: false,
                preventDefaultBubble: false
            },
            grandparent: {
                captureEnabled: true,
                bubbleEnabled: true,
                stopPropCapture: false,
                stopPropBubble: false,
                stopImmediatePropCapture: false,
                stopImmediatePropBubble: false,
                preventDefaultCapture: false,
                preventDefaultBubble: false
            },
            parent: {
                captureEnabled: true,
                bubbleEnabled: true,
                stopPropCapture: false,
                stopPropBubble: false,
                stopImmediatePropCapture: false,
                stopImmediatePropBubble: false,
                preventDefaultCapture: false,
                preventDefaultBubble: false
            },
            target: {
                // Target phase specific listeners
                bubbleListenerEnabled: true,
                captureListenerEnabled: true,
                // Target phase registration order demo (Lesson 10)
                targetRegistrationOrder: 'bubble-first', // 'bubble-first' or 'capture-first'
                stopPropOnTarget: false,
                stopImmediatePropOnTarget: false,
                preventDefaultOnTarget: false
            }
        };

        // Execution & Animation Engine State
        let stepsSequence = [];
        let currentStepIndex = -1;
        let isPlaying = false;
        let playTimer = null;
        let stepSpeed = 900; // ms
        let lastClickedNode = 'target';

        /**
         * Initialization
         */
        window.addEventListener('DOMContentLoaded', () => {
            renderNodeTabs();
            renderNodeControls(activeTab);
            logSystemMessage('System initialized. Click any DOM node in the hierarchy to simulate an event.');
            // Initial path computation
            prepareEventSequence('target');
        });

        function updateSpeedLabel() {
            const val = document.getElementById('speedRange').value;
            stepSpeed = parseInt(val, 10);
            document.getElementById('speedLabel').textContent = `${(stepSpeed / 1000).toFixed(1)}s / step`;
            if (isPlaying) {
                pauseAnimation();
                startAnimation();
            }
        }

        /**
         * Preset Handler Scenarios
         */
        function applyPreset(presetName) {
            // Reset configurations
            nodesList.forEach(n => {
                if (n === 'target') {
                    nodeConfig.target.bubbleListenerEnabled = true;
                    nodeConfig.target.captureListenerEnabled = true;
                    nodeConfig.target.targetRegistrationOrder = 'bubble-first';
                    nodeConfig.target.stopPropOnTarget = false;
                    nodeConfig.target.stopImmediatePropOnTarget = false;
                    nodeConfig.target.preventDefaultOnTarget = false;
                } else {
                    nodeConfig[n].captureEnabled = true;
                    nodeConfig[n].bubbleEnabled = true;
                    nodeConfig[n].stopPropCapture = false;
                    nodeConfig[n].stopPropBubble = false;
                    nodeConfig[n].stopImmediatePropCapture = false;
                    nodeConfig[n].stopImmediatePropBubble = false;
                    nodeConfig[n].preventDefaultCapture = false;
                    nodeConfig[n].preventDefaultBubble = false;
                }
            });

            if (presetName === 'stop-capture') {
                nodeConfig.parent.stopPropCapture = true;
                logSystemMessage('Preset Applied: stopPropagation() set on parent (Capturing Phase).');
            } else if (presetName === 'stop-bubble') {
                nodeConfig.parent.stopPropBubble = true;
                logSystemMessage('Preset Applied: stopPropagation() set on parent (Bubbling Phase).');
            } else if (presetName === 'prevent-default') {
                nodeConfig.target.preventDefaultOnTarget = true;
                logSystemMessage('Preset Applied: preventDefault() set on target element.');
            } else if (presetName === 'target-order') {
                nodeConfig.target.targetRegistrationOrder = 'bubble-first';
                logSystemMessage('Preset Applied: Target Registration Order set to Bubble-First (Demonstrating Lesson 10).');
            } else {
                logSystemMessage('Preset Applied: Reset to full default propagation.');
            }

            renderNodeControls(activeTab);
            prepareEventSequence(lastClickedNode);
            replayEvent();
        }

        /**
         * Compute Event Sequence according to WHATWG Spec
         */
        function prepareEventSequence(targetNodeId) {
            lastClickedNode = targetNodeId;
            stepsSequence = [];

            // Identify index of target node in standard chain
            const targetIndex = nodesList.indexOf(targetNodeId);
            const captureChain = nodesList.slice(0, targetIndex);
            const bubbleChain = nodesList.slice(0, targetIndex).reverse();

            let defaultPreventedState = false;
            let propagationStopped = false;
            let immediatePropagationStopped = false;

            // --- PHASE 1: CAPTURING PHASE (eventPhase = 1) ---
            for (let i = 0; i < captureChain.length; i++) {
                if (propagationStopped || immediatePropagationStopped) break;

                const nodeId = captureChain[i];
                const cfg = nodeConfig[nodeId];

                if (cfg && cfg.captureEnabled) {
                    let logActions = [];
                    let localStopped = false;
                    let localImmediateStopped = false;

                    if (cfg.preventDefaultCapture) {
                        defaultPreventedState = true;
                        logActions.push('preventDefault()');
                    }
                    if (cfg.stopImmediatePropCapture) {
                        immediatePropagationStopped = true;
                        localImmediateStopped = true;
                        logActions.push('stopImmediatePropagation()');
                    }
                    if (cfg.stopPropCapture) {
                        propagationStopped = true;
                        localStopped = true;
                        logActions.push('stopPropagation()');
                    }

                    stepsSequence.push({
                        phaseNum: 1,
                        phaseName: 'CAPTURING_PHASE',
                        nodeId: nodeId,
                        targetId: targetNodeId,
                        listenerType: 'Capture Listener',
                        defaultPrevented: defaultPreventedState,
                        stopped: localStopped || localImmediateStopped || propagationStopped,
                        actions: logActions
                    });

                    if (localImmediateStopped || localStopped) break;
                }
            }

            // --- PHASE 2: AT TARGET PHASE (eventPhase = 2) ---
            if (!propagationStopped && !immediatePropagationStopped) {
                const cfgTarget = nodeConfig.target;
                
                // Construct target listeners based on registration order setting (Lesson 10)
                let targetListeners = [];
                if (targetNodeId === 'target') {
                    if (cfgTarget.targetRegistrationOrder === 'bubble-first') {
                        if (cfgTarget.bubbleListenerEnabled) {
                            targetListeners.push({ type: 'Bubble Handler (Registered 1st)', mode: 'bubble' });
                        }
                        if (cfgTarget.captureListenerEnabled) {
                            targetListeners.push({ type: 'Capture Handler (Registered 2nd)', mode: 'capture' });
                        }
                    } else {
                        if (cfgTarget.captureListenerEnabled) {
                            targetListeners.push({ type: 'Capture Handler (Registered 1st)', mode: 'capture' });
                        }
                        if (cfgTarget.bubbleListenerEnabled) {
                            targetListeners.push({ type: 'Bubble Handler (Registered 2nd)', mode: 'bubble' });
                        }
                    }
                } else {
                    // If target was an intermediate node clicked directly
                    const cfg = nodeConfig[targetNodeId];
                    if (cfg.bubbleEnabled) targetListeners.push({ type: 'Bubble Handler', mode: 'bubble' });
                    if (cfg.captureEnabled) targetListeners.push({ type: 'Capture Handler', mode: 'capture' });
                }

                for (let l = 0; l < targetListeners.length; l++) {
                    if (immediatePropagationStopped) break;

                    const listener = targetListeners[l];
                    let logActions = [];
                    let cfg = (targetNodeId === 'target') ? cfgTarget : nodeConfig[targetNodeId];

                    if ((targetNodeId === 'target' && cfgTarget.preventDefaultOnTarget) || 
                        (targetNodeId !== 'target' && (cfg.preventDefaultCapture || cfg.preventDefaultBubble))) {
                        defaultPreventedState = true;
                        logActions.push('preventDefault()');
                    }

                    if ((targetNodeId === 'target' && cfgTarget.stopImmediatePropOnTarget) ||
                        (targetNodeId !== 'target' && (cfg.stopImmediatePropCapture || cfg.stopImmediatePropBubble))) {
                        immediatePropagationStopped = true;
                        logActions.push('stopImmediatePropagation()');
                    }

                    if ((targetNodeId === 'target' && cfgTarget.stopPropOnTarget) ||
                        (targetNodeId !== 'target' && (cfg.stopPropCapture || cfg.stopPropBubble))) {
                        propagationStopped = true;
                        logActions.push('stopPropagation()');
                    }

                    stepsSequence.push({
                        phaseNum: 2,
                        phaseName: 'AT_TARGET',
                        nodeId: targetNodeId,
                        targetId: targetNodeId,
                        listenerType: listener.type,
                        defaultPrevented: defaultPreventedState,
                        stopped: propagationStopped || immediatePropagationStopped,
                        actions: logActions
                    });

                    if (immediatePropagationStopped) break;
                }
            }

            // --- PHASE 3: BUBBLING PHASE (eventPhase = 3) ---
            if (!propagationStopped && !immediatePropagationStopped) {
                for (let i = 0; i < bubbleChain.length; i++) {
                    if (propagationStopped || immediatePropagationStopped) break;

                    const nodeId = bubbleChain[i];
                    const cfg = nodeConfig[nodeId];

                    if (cfg && cfg.bubbleEnabled) {
                        let logActions = [];
                        let localStopped = false;
                        let localImmediateStopped = false;

                        if (cfg.preventDefaultBubble) {
                            defaultPreventedState = true;
                            logActions.push('preventDefault()');
                        }
                        if (cfg.stopImmediatePropBubble) {
                            immediatePropagationStopped = true;
                            localImmediateStopped = true;
                            logActions.push('stopImmediatePropagation()');
                        }
                        if (cfg.stopPropBubble) {
                            propagationStopped = true;
                            localStopped = true;
                            logActions.push('stopPropagation()');
                        }

                        stepsSequence.push({
                            phaseNum: 3,
                            phaseName: 'BUBBLING_PHASE',
                            nodeId: nodeId,
                            targetId: targetNodeId,
                            listenerType: 'Bubble Listener',
                            defaultPrevented: defaultPreventedState,
                            stopped: localStopped || localImmediateStopped || propagationStopped,
                            actions: logActions
                        });

                        if (localImmediateStopped || localStopped) break;
                    }
                }
            }

            // FINAL STEP: Dispatch Complete
            stepsSequence.push({
                phaseNum: 0,
                phaseName: 'DISPATCH_COMPLETE',
                nodeId: null, // currentTarget becomes null after dispatch!
                targetId: targetNodeId,
                listenerType: 'Completed',
                defaultPrevented: defaultPreventedState,
                stopped: propagationStopped || immediatePropagationStopped,
                actions: []
            });
        }

        /**
         * Animation & Playback Engine
         */
        function triggerNodeClick(nodeId, event) {
            if (event) event.stopPropagation();
            pauseAnimation();
            prepareEventSequence(nodeId);
            currentStepIndex = -1;
            clearConsoleLog();
            logSystemMessage(`User clicked element: <code class="text-purple-300 font-bold">${nodeId}</code>. Starting event propagation...`);
            stepNext();
        }

        function togglePlayPause() {
            if (isPlaying) {
                pauseAnimation();
            } else {
                startAnimation();
            }
        }

        function startAnimation() {
            if (currentStepIndex >= stepsSequence.length - 1) {
                currentStepIndex = -1;
                clearConsoleLog();
            }
            isPlaying = true;
            document.getElementById('playIcon').className = 'fa-solid fa-pause';
            document.getElementById('playText').textContent = 'Pause';
            stepNext();
            playTimer = setInterval(() => {
                if (!stepNext()) {
                    pauseAnimation();
                }
            }, stepSpeed);
        }

        function pauseAnimation() {
            isPlaying = false;
            if (playTimer) clearInterval(playTimer);
            document.getElementById('playIcon').className = 'fa-solid fa-play';
            document.getElementById('playText').textContent = 'Auto Play';
        }

        function replayEvent() {
            pauseAnimation();
            currentStepIndex = -1;
            clearConsoleLog();
            prepareEventSequence(lastClickedNode);
            startAnimation();
        }

        function stepNext() {
            if (stepsSequence.length === 0) {
                prepareEventSequence(lastClickedNode);
            }

            currentStepIndex++;

            if (currentStepIndex >= stepsSequence.length) {
                pauseAnimation();
                return false;
            }

            const step = stepsSequence[currentStepIndex];
            applyStepToUI(step);

            if (currentStepIndex === stepsSequence.length - 1) {
                pauseAnimation();
                return false;
            }

            return true;
        }

        /**
         * Update UI Elements for current step
         */
        function applyStepToUI(step) {
            // 1. Reset all node visual classes
            nodesList.forEach(n => {
                const el = document.getElementById(`node-${n}`);
                el.className = el.className.replace(/active-capture|active-target|active-bubble|active-stopped/g, '').trim();
                
                // Update node phase badge
                const badgeBox = document.getElementById(`badges-${n}`);
                if (badgeBox && n !== 'target') {
                    badgeBox.innerHTML = `<span class="px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">Phase: Idle</span>`;
                }
            });

            // 2. Highlight active node if not completed
            if (step.nodeId) {
                const el = document.getElementById(`node-${step.nodeId}`);
                let phaseClass = 'active-capture';
                let badgeColor = 'bg-amber-500/20 text-amber-300 border-amber-500/40';

                if (step.stopped) {
                    phaseClass = 'active-stopped';
                    badgeColor = 'bg-rose-500/20 text-rose-300 border-rose-500/40';
                } else if (step.phaseNum === 2) {
                    phaseClass = 'active-target';
                    badgeColor = 'bg-purple-500/20 text-purple-300 border-purple-500/40';
                } else if (step.phaseNum === 3) {
                    phaseClass = 'active-bubble';
                    badgeColor = 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
                }

                if (el) el.classList.add(phaseClass);

                const badgeBox = document.getElementById(`badges-${step.nodeId}`);
                if (badgeBox && step.nodeId !== 'target') {
                    badgeBox.innerHTML = `<span class="px-2 py-0.5 rounded-full border font-semibold ${badgeColor}">${step.phaseName}</span>`;
                }
            }

            // 3. Update Live Inspector Panel
            document.getElementById('insp-type').textContent = `'click'`;
            document.getElementById('insp-phase').textContent = `${step.phaseNum} (${step.phaseName})`;

            // Color coding phase text
            const inspPhaseEl = document.getElementById('insp-phase');
            if (step.phaseNum === 1) inspPhaseEl.className = 'font-bold text-amber-400';
            else if (step.phaseNum === 2) inspPhaseEl.className = 'font-bold text-purple-400';
            else if (step.phaseNum === 3) inspPhaseEl.className = 'font-bold text-cyan-400';
            else inspPhaseEl.className = 'font-bold text-slate-400';

            document.getElementById('insp-target').textContent = step.targetId ? `${step.targetId}` : 'null';
            document.getElementById('insp-currentTarget').textContent = step.nodeId ? `${step.nodeId}` : 'null (Dispatch Completed)';
            document.getElementById('insp-defaultPrevented').textContent = step.defaultPrevented ? 'true' : 'false';
            document.getElementById('insp-defaultPrevented').className = step.defaultPrevented ? 'text-rose-400 font-bold' : 'text-emerald-400 font-semibold';

            // 4. Append to Execution Log
            appendExecutionLog(step);

            // 5. Update Default Action Status Banner on final step
            if (step.phaseNum === 0) {
                const banner = document.getElementById('defaultActionBanner');
                if (step.defaultPrevented) {
                    banner.className = "mt-4 p-3 rounded-xl border text-xs font-semibold flex items-center justify-between bg-rose-950/40 border-rose-500/40 text-rose-300 shadow-lg shadow-rose-900/20";
                    banner.innerHTML = `
                        <span class="flex items-center gap-2">
                            <i class="fa-solid fa-ban text-rose-400 text-sm"></i> Default Action CANCELLED via preventDefault()
                        </span>
                        <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-rose-900/60 text-rose-200 border border-rose-700">Link Navigation Blocked</span>
                    `;
                } else {
                    banner.className = "mt-4 p-3 rounded-xl border text-xs font-semibold flex items-center justify-between bg-emerald-950/40 border-emerald-500/40 text-emerald-300 shadow-lg shadow-emerald-900/20";
                    banner.innerHTML = `
                        <span class="flex items-center gap-2">
                            <i class="fa-solid fa-circle-check text-emerald-400 text-sm"></i> Default Action EXECUTED
                        </span>
                        <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-900/60 text-emerald-200 border border-emerald-700">Followed Target Link</span>
                    `;
                }
            }
        }

        /**
         * Log Rendering
         */
        function appendExecutionLog(step) {
            const logContainer = document.getElementById('executionLog');

            if (step.phaseNum === 0) {
                const div = document.createElement('div');
                div.className = "p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-[11px] flex items-center justify-between";
                div.innerHTML = `
                    <span class="text-slate-400 font-semibold"><i class="fa-solid fa-flag-checkered mr-1"></i> Dispatch Completed</span>
                    <span class="text-slate-400 italic">event.currentTarget is now null</span>
                `;
                logContainer.appendChild(div);
                logContainer.scrollTop = logContainer.scrollHeight;
                return;
            }

            let phaseTag = '';
            if (step.phaseNum === 1) phaseTag = `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">CAPTURING</span>`;
            else if (step.phaseNum === 2) phaseTag = `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">AT TARGET</span>`;
            else if (step.phaseNum === 3) phaseTag = `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">BUBBLING</span>`;

            let actionBadges = step.actions.map(act => {
                if (act.includes('stopPropagation')) return `<span class="px-1.5 py-0.5 rounded text-[10px] bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold"><i class="fa-solid fa-hand-stop"></i> ${act}</span>`;
                if (act.includes('preventDefault')) return `<span class="px-1.5 py-0.5 rounded text-[10px] bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold"><i class="fa-solid fa-ban"></i> ${act}</span>`;
                return `<span class="px-1.5 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 border border-slate-700">${act}</span>`;
            }).join(' ');

            const div = document.createElement('div');
            div.className = `p-2 rounded-lg border text-[11px] space-y-1 transition ${step.stopped ? 'bg-rose-950/20 border-rose-500/40' : 'bg-slate-900/90 border-slate-800'}`;

            div.innerHTML = `
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-1.5">
                        ${phaseTag}
                        <span class="font-bold text-slate-200">${step.nodeId}</span>
                        <span class="text-slate-400">(${step.listenerType})</span>
                    </div>
                    ${step.stopped ? '<span class="text-rose-400 font-bold text-[10px] uppercase"><i class="fa-solid fa-circle-xmark"></i> Halted Wave</span>' : ''}
                </div>
                ${actionBadges ? `<div class="pt-0.5 flex flex-wrap gap-1">${actionBadges}</div>` : ''}
            `;

            logContainer.appendChild(div);
            logContainer.scrollTop = logContainer.scrollHeight;
        }

        function logSystemMessage(msg) {
            const logContainer = document.getElementById('executionLog');
            const div = document.createElement('div');
            div.className = "p-2 rounded-lg bg-purple-950/20 border border-purple-500/20 text-purple-300 text-[11px]";
            div.innerHTML = `<i class="fa-solid fa-info-circle mr-1 text-purple-400"></i> ${msg}`;
            logContainer.appendChild(div);
            logContainer.scrollTop = logContainer.scrollHeight;
        }

        function clearConsoleLog() {
            document.getElementById('executionLog').innerHTML = '';
        }

        /**
         * Control Matrix Tab & Form Rendering
         */
        function renderNodeTabs() {
            const container = document.getElementById('nodeTabContainer');
            container.innerHTML = nodesList.map(n => {
                const isActive = n === activeTab;
                return `
                    <button onclick="switchTab('${n}')" class="px-3 py-1.5 text-xs font-mono font-semibold rounded-t-lg transition border-b-2 whitespace-nowrap ${isActive ? 'bg-slate-800 text-purple-300 border-purple-500' : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-800/50'}">
                        ${n === 'target' ? '<i class="fa-solid fa-bullseye text-purple-400 mr-1"></i>' : ''}${n}
                    </button>
                `;
            }).join('');
        }

        function switchTab(nodeId) {
            activeTab = nodeId;
            renderNodeTabs();
            renderNodeControls(nodeId);
        }

        function renderNodeControls(nodeId) {
            const panel = document.getElementById('nodeControlPanel');

            if (nodeId === 'target') {
                const cfg = nodeConfig.target;
                panel.innerHTML = `
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        <!-- Registration Order Setting (Lesson 10 Demo) -->
                        <div class="sm:col-span-2 p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                            <label class="text-xs font-semibold text-purple-300 block flex items-center justify-between">
                                <span><i class="fa-solid fa-arrows-up-down mr-1"></i> Target Listener Registration Order:</span>
                                <span class="text-[10px] text-slate-400 font-normal">Lesson 10 Rule</span>
                            </label>
                            <select onchange="updateTargetConfig('targetRegistrationOrder', this.value)" class="w-full bg-slate-900 border border-slate-700 text-xs rounded-lg p-2 text-slate-200 font-mono focus:border-purple-500 focus:outline-none">
                                <option value="bubble-first" ${cfg.targetRegistrationOrder === 'bubble-first' ? 'selected' : ''}>1. Bubble Handler Registered First -> 2. Capture Handler Registered Second</option>
                                <option value="capture-first" ${cfg.targetRegistrationOrder === 'capture-first' ? 'selected' : ''}>1. Capture Handler Registered First -> 2. Bubble Handler Registered Second</option>
                            </select>
                        </div>

                        <!-- Listeners Enable Toggles -->
                        <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                            <label class="text-xs font-semibold text-slate-300 block">Listeners Attached:</label>
                            <div class="space-y-1.5 text-xs">
                                <label class="flex items-center gap-2 text-slate-300 cursor-pointer">
                                    <input type="checkbox" ${cfg.bubbleListenerEnabled ? 'checked' : ''} onchange="updateTargetConfig('bubbleListenerEnabled', this.checked)" class="rounded accent-purple-500">
                                    <span>Bubble Handler Attached</span>
                                </label>
                                <label class="flex items-center gap-2 text-slate-300 cursor-pointer">
                                    <input type="checkbox" ${cfg.captureListenerEnabled ? 'checked' : ''} onchange="updateTargetConfig('captureListenerEnabled', this.checked)" class="rounded accent-purple-500">
                                    <span>Capture Handler Attached</span>
                                </label>
                            </div>
                        </div>

                        <!-- Event Control Methods -->
                        <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                            <label class="text-xs font-semibold text-slate-300 block">Target Event Method Invocation:</label>
                            <div class="space-y-1.5 text-xs">
                                <label class="flex items-center gap-2 text-slate-300 cursor-pointer">
                                    <input type="checkbox" ${cfg.stopPropagationOnTarget ? 'checked' : ''} onchange="updateTargetConfig('stopPropOnTarget', this.checked)" class="rounded accent-rose-500">
                                    <span class="text-rose-300 font-mono">event.stopPropagation()</span>
                                </label>
                                <label class="flex items-center gap-2 text-slate-300 cursor-pointer">
                                    <input type="checkbox" ${cfg.stopImmediatePropOnTarget ? 'checked' : ''} onchange="updateTargetConfig('stopImmediatePropOnTarget', this.checked)" class="rounded accent-rose-500">
                                    <span class="text-rose-300 font-mono">event.stopImmediatePropagation()</span>
                                </label>
                                <label class="flex items-center gap-2 text-slate-300 cursor-pointer">
                                    <input type="checkbox" ${cfg.preventDefaultOnTarget ? 'checked' : ''} onchange="updateTargetConfig('preventDefaultOnTarget', this.checked)" class="rounded accent-rose-500">
                                    <span class="text-rose-300 font-mono">event.preventDefault()</span>
                                </label>
                            </div>
                        </div>

                    </div>
                `;
            } else {
                const cfg = nodeConfig[nodeId];
                panel.innerHTML = `
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        <!-- Capturing Phase Options -->
                        <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                            <span class="text-xs font-semibold text-amber-400 block border-b border-slate-800 pb-1.5 flex items-center justify-between">
                                <span><i class="fa-solid fa-arrow-down-long mr-1"></i> Capturing Phase ({ capture: true })</span>
                            </span>
                            <div class="space-y-1.5 text-xs">
                                <label class="flex items-center gap-2 text-slate-300 cursor-pointer">
                                    <input type="checkbox" ${cfg.captureEnabled ? 'checked' : ''} onchange="updateNodeConfig('${nodeId}', 'captureEnabled', this.checked)" class="rounded accent-amber-500">
                                    <span>Listener Enabled</span>
                                </label>
                                <label class="flex items-center gap-2 text-slate-300 cursor-pointer">
                                    <input type="checkbox" ${cfg.stopPropCapture ? 'checked' : ''} onchange="updateNodeConfig('${nodeId}', 'stopPropCapture', this.checked)" class="rounded accent-rose-500">
                                    <span class="text-rose-300 font-mono">stopPropagation()</span>
                                </label>
                                <label class="flex items-center gap-2 text-slate-300 cursor-pointer">
                                    <input type="checkbox" ${cfg.stopImmediatePropCapture ? 'checked' : ''} onchange="updateNodeConfig('${nodeId}', 'stopImmediatePropCapture', this.checked)" class="rounded accent-rose-500">
                                    <span class="text-rose-300 font-mono">stopImmediatePropagation()</span>
                                </label>
                                <label class="flex items-center gap-2 text-slate-300 cursor-pointer">
                                    <input type="checkbox" ${cfg.preventDefaultCapture ? 'checked' : ''} onchange="updateNodeConfig('${nodeId}', 'preventDefaultCapture', this.checked)" class="rounded accent-rose-500">
                                    <span class="text-rose-300 font-mono">preventDefault()</span>
                                </label>
                            </div>
                        </div>

                        <!-- Bubbling Phase Options -->
                        <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                            <span class="text-xs font-semibold text-cyan-400 block border-b border-slate-800 pb-1.5 flex items-center justify-between">
                                <span><i class="fa-solid fa-arrow-up-long mr-1"></i> Bubbling Phase ({ capture: false })</span>
                            </span>
                            <div class="space-y-1.5 text-xs">
                                <label class="flex items-center gap-2 text-slate-300 cursor-pointer">
                                    <input type="checkbox" ${cfg.bubbleEnabled ? 'checked' : ''} onchange="updateNodeConfig('${nodeId}', 'bubbleEnabled', this.checked)" class="rounded accent-cyan-500">
                                    <span>Listener Enabled</span>
                                </label>
                                <label class="flex items-center gap-2 text-slate-300 cursor-pointer">
                                    <input type="checkbox" ${cfg.stopPropBubble ? 'checked' : ''} onchange="updateNodeConfig('${nodeId}', 'stopPropBubble', this.checked)" class="rounded accent-rose-500">
                                    <span class="text-rose-300 font-mono">stopPropagation()</span>
                                </label>
                                <label class="flex items-center gap-2 text-slate-300 cursor-pointer">
                                    <input type="checkbox" ${cfg.stopImmediatePropBubble ? 'checked' : ''} onchange="updateNodeConfig('${nodeId}', 'stopImmediatePropBubble', this.checked)" class="rounded accent-rose-500">
                                    <span class="text-rose-300 font-mono">stopImmediatePropagation()</span>
                                </label>
                                <label class="flex items-center gap-2 text-slate-300 cursor-pointer">
                                    <input type="checkbox" ${cfg.preventDefaultBubble ? 'checked' : ''} onchange="updateNodeConfig('${nodeId}', 'preventDefaultBubble', this.checked)" class="rounded accent-rose-500">
                                    <span class="text-rose-300 font-mono">preventDefault()</span>
                                </label>
                            </div>
                        </div>

                    </div>
                `;
            }
        }

        function updateNodeConfig(nodeId, key, value) {
            nodeConfig[nodeId][key] = value;
            prepareEventSequence(lastClickedNode);
        }

        function updateTargetConfig(key, value) {
            nodeConfig.target[key] = value;
            prepareEventSequence(lastClickedNode);
        }
    </script>
</body>
</html>
