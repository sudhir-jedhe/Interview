# **Browser Input Pipeline — Senior Frontend Deep Dive**

Your cheat sheet is a good starting point. The key concept is that **input processing, JavaScript execution, browser default actions and rendering are coordinated, but they don't always happen in the exact seven-step sequence shown.**

Some input processing happens outside the main thread. Some events can be delayed, coalesced or cancelled. Scrolling may even proceed on a compositor thread without waiting for JavaScript.

Let's refine the model and connect it to React, browser rendering and performance debugging.

## **1. The actual browser input architecture**

A useful conceptual model:

**Physical input**

Mouse · Touch · Pen · Keyboard

**Operating system**

Hardware events and input delivery

**Browser input processing**

Coordinates · Hit testing · Gesture handling

**Compositor path**

Some scrolling and visual updates can proceed without main-thread JavaScript.

**Main-thread path**

DOM events, JavaScript handlers, DOM and style updates.

**Rendering and presentation**

Style · Layout · Paint · Rasterization · Compositing

This is a conceptual architecture, not a guaranteed event sequence for every browser.

### **Important correction to your seven steps**

Your original model suggests:

```plaintext
Hit testing
   ↓
Create event
   ↓
JavaScript
   ↓
Default action
   ↓
Rendering
```

But the real implementation is more nuanced:

- Browsers can perform hit testing using compositor-related data.
- The browser may need main-thread coordination when hit testing depends on updated DOM or layout information.
- Default actions can be coordinated with event dispatch and may occur before or after other relevant processing.
- Scrolling can sometimes happen independently of main-thread JavaScript.
- Not every input event causes a rendering update.

**Interview takeaway:** Don't describe all input as a single main-thread pipeline. Understand the distinction between browser input processing, main-thread event dispatch and compositor-driven updates.

## **2. Browser threads: Main thread vs compositor thread**

This is one of the most important topics for frontend performance.

### **Main thread**

Typically handles:

- JavaScript execution.
- DOM manipulation.
- Event listeners.
- Style calculation.
- Layout.
- Many paint-related operations.

### **Compositor thread**

Helps coordinate:

- Composited layers.
- Scrolling in eligible situations.
- Compositor-driven animations.
- Combining rendered surfaces.

The rasterization work may also involve dedicated worker threads, depending on browser architecture.

### **Example: Why can scrolling remain smooth when JavaScript is busy?**

Consider:

```javascript
while (true) {
  // Blocks the main thread.
}
```

The main thread cannot process normal JavaScript events or update the DOM.

However, scrolling may still appear to work if the browser can handle that scroll through its compositor path.

This is not guaranteed for every page or interaction.

If the scroll requires synchronous main-thread work, such as certain non-passive touch or wheel listeners, it may have to wait.

**Senior interview question:** Why does a page sometimes scroll while its JavaScript main thread is blocked?

Answer: Because eligible scrolling can be handled asynchronously by the compositor without waiting for main-thread JavaScript.

## **3. Hit testing: How does the browser know what you clicked?**

Hit testing determines which rendered element is associated with an input coordinate.

Imagine:

```html
<div class="card">
  <button id="save">
    <span>Save</span>
  </button>
</div>
```

The user clicks the text `Save`.

Conceptually:

```plaintext
Pointer coordinates
       |
       v
Browser hit testing
       |
       v
Target: span
       |
       v
Event propagation
       |
       v
button listener
       |
       v
card listener
```

JavaScript:

```javascript
const card = document.querySelector(".card");
const button = document.querySelector("#save");

card.addEventListener("click", (event) => {
  console.log("Card listener");
  console.log("Target:", event.target);
  console.log("Current:", event.currentTarget);
});

button.addEventListener("click", (event) => {
  console.log("Button listener");
});
```

If the span is the target, the output is:

```plaintext
Button listener
Card listener
```

The button listener receives the event through bubbling even though the span was clicked.

### `target`**&#x20;vs&#x20;**`currentTarget`

| Property               | Meaning                                                                     |
| ---------------------- | --------------------------------------------------------------------------- |
| `event.target`         | Original event target (subject to retargeting across shadow DOM boundaries) |
| `event.currentTarget`  | Element whose listener is currently executing                               |
| `event.composedPath()` | Event propagation path, including relevant shadow DOM details               |

A useful debugging example:

```javascript
document.addEventListener("click", (event) => {
  console.log("Target:", event.target);
  console.log("Current target:", event.currentTarget);
  console.log("Path:", event.composedPath());
});
```

### **Senior-level detail: Hit testing and CSS**

These CSS properties can affect which element receives pointer input:

```css
.overlay {
  pointer-events: none;
}

.button {
  pointer-events: auto;
}
```

- `pointer-events: none` generally makes the element itself not a pointer-event target.
- `z-index` and stacking contexts influence which overlapping element is hit.
- Transparent elements can still receive pointer events.
- Hit testing is not simply based on visual appearance.

For example, an invisible overlay can accidentally block clicks on buttons underneath it.

## **4. Event propagation: Capture → Target → Bubble**

Your three-phase explanation is correct, with one useful refinement: the capture path starts at the relevant top-level event target and proceeds down to the target. At-target listeners can be registered for capture or non-capture behavior.

Example:

```html
<div id="parent">
  <button id="child">Click me</button>
</div>
```

```javascript
const parent = document.querySelector("#parent");
const child = document.querySelector("#child");

parent.addEventListener("click", () => console.log("Parent capture"), true);

child.addEventListener("click", () => console.log("Child capture"), true);

child.addEventListener("click", () => console.log("Child bubble"));

parent.addEventListener("click", () => console.log("Parent bubble"));
```

Output:

```plaintext
Parent capture
Child capture
Child bubble
Parent bubble
```

**Event propagation**

1. **Capture phase**

   Window → Document → HTML → Parent → Target

2. **Target phase**

   Listeners registered on the target execute.

3. **Bubble phase**

   Target → Parent → HTML → Document → Window

### **Three methods you must distinguish**

```javascript
event.stopPropagation();
```

Stops further propagation along the event path. It doesn't stop other listeners on the same element.

```javascript
event.stopImmediatePropagation();
```

Stops further propagation and prevents subsequent listeners on the same element from executing.

```javascript
event.preventDefault();
```

Cancels a cancellable browser default action, provided the event is cancelable and the listener isn't passive.

It does not stop propagation.

**Interview trap:** `preventDefault()` does not mean "stop the event."

### **Event delegation**

Instead of attaching 1,000 listeners:

```javascript
document.querySelectorAll(".item").forEach((item) => {
  item.addEventListener("click", handleClick);
});
```

Attach one listener to a parent:

```javascript
document.querySelector("#list").addEventListener("click", (event) => {
  const item = event.target.closest("[data-id]");

  if (!item || !event.currentTarget.contains(item)) {
    return;
  }

  console.log("Selected:", item.dataset.id);
});
```

Benefits:

- Fewer listener registrations.
- Works for dynamically added children.
- Centralized handling.
- Useful for large lists and tables.

Caveat: Not all events bubble. For example, native `focus` and `blur` don't bubble; use `focusin` and `focusout` for bubbling equivalents.

## **5. Pointer Events: A unified input API**

Your recommendation to prefer Pointer Events is correct for most new cross-device interactions.

```javascript
element.addEventListener("pointerdown", (event) => {
  console.log({
    type: event.pointerType,
    id: event.pointerId,
    x: event.clientX,
    y: event.clientY,
    pressure: event.pressure,
  });
});
```

`pointerType` commonly contains:

```plaintext
mouse
touch
pen
```

Pointer Events also provide:

- `pointerId`
- `pressure`
- `tiltX` / `tiltY`
- `width` / `height`
- `isPrimary`
- `pointercancel`

### **Pointer capture — very important**

Consider a drag-and-drop interface.

The user presses a card, drags it outside the card, and releases it.

Without pointer capture, subsequent pointer events may target other elements as the pointer moves.

Use pointer capture:

```javascript
const card = document.querySelector(".card");

card.addEventListener("pointerdown", (event) => {
  card.setPointerCapture(event.pointerId);
});

card.addEventListener("pointermove", (event) => {
  if (card.hasPointerCapture(event.pointerId)) {
    console.log(event.clientX, event.clientY);
  }
});

card.addEventListener("pointerup", (event) => {
  if (card.hasPointerCapture(event.pointerId)) {
    card.releasePointerCapture(event.pointerId);
  }
});
```

Pointer capture directs subsequent events for that pointer to the capturing element until capture is released or implicitly lost.

This is useful for:

- Drag and drop.
- Drawing applications.
- Sliders.
- Resizable panels.
- Canvas interactions.

### `pointercancel`

Don't assume every `pointerdown` ends with `pointerup`.

The browser may cancel an interaction, for example when it takes over a touch gesture for scrolling or when the input interaction is otherwise interrupted.

```javascript
element.addEventListener("pointercancel", () => {
  // Reset drag/drawing state.
});
```

A robust interaction handles both `pointerup` and `pointercancel`.

## **6.&#x20;**`touch-action`**: Declare gesture ownership**

This is one of the most important browser input performance features.

```css
.drawing-canvas {
  touch-action: none;
}
```

This tells the browser that the application intends to handle gestures on the element rather than relying on the browser's normal touch panning and zooming behavior there.

Common values:

| Value          | Behavior                                                                                           |
| -------------- | -------------------------------------------------------------------------------------------------- |
| `auto`         | Browser handles gestures normally                                                                  |
| `none`         | Disables browser handling of direct-manipulation panning and zooming on that element               |
| `pan-x`        | Allows horizontal browser panning                                                                  |
| `pan-y`        | Allows vertical browser panning                                                                    |
| `pinch-zoom`   | Allows browser pinch zoom                                                                          |
| `manipulation` | Allows panning and pinch zoom, while disabling certain additional gestures such as double-tap zoom |

### **Example: Drawing canvas**

```css
.canvas {
  touch-action: none;
}
```

```javascript
canvas.addEventListener("pointerdown", startDrawing);
canvas.addEventListener("pointermove", draw);
canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);
```

### **Example: Horizontal carousel with vertical page scrolling**

```css
.carousel {
  touch-action: pan-y;
  overflow-x: auto;
}
```

This allows the browser to retain vertical panning while the application implements its horizontal interaction.

Important correction: `touch-action` doesn't mean "JavaScript handles all remaining gestures" automatically. Your pointer-event logic still needs to implement the intended interaction.

Also, the browser determines applicable `touch-action` behavior at the start of the gesture. Changing the property after the gesture begins generally won't change the current gesture's behavior.

## **7. Passive event listeners**

Consider this listener:

```javascript
document.addEventListener("touchmove", (event) => {
  doSomething();
});
```

The browser may need to wait to determine whether the listener will call `preventDefault()` before proceeding with a scroll.

If you promise not to cancel the event:

```javascript
document.addEventListener(
  "touchmove",
  (event) => {
    doSomething();
  },
  { passive: true },
);
```

The browser can proceed without waiting for that cancellation decision.

### **Important distinction**

| Listener                             | Can call `preventDefault()`?       |
| ------------------------------------ | ---------------------------------- |
| Normal listener                      | Yes, if event is cancelable        |
| Passive listener                     | No                                 |
| `passive: true` + `preventDefault()` | Does not cancel the default action |

Passive listeners are particularly relevant for touch and wheel events that might block scrolling.

However, `scroll` itself is not a cancelable event, so marking a scroll listener passive doesn't provide the same benefit as it does for potentially blocking touch or wheel listeners.

Also, some browsers treat certain document-level `touchstart`, `touchmove` or `wheel` listeners as passive by default. Specify your intention explicitly when it matters.

## **8. Event loop: When does JavaScript execute?**

Your event-loop flow is mostly correct, but there is an important distinction between event dispatch, microtasks and rendering.

Consider:

```javascript
button.addEventListener("click", () => {
  console.log("1. Click handler");

  Promise.resolve().then(() => {
    console.log("2. Promise callback");
  });

  requestAnimationFrame(() => {
    console.log("3. Animation frame callback");
  });

  console.log("4. Handler complete");
});
```

A typical sequence when a rendering opportunity follows the event:

```plaintext
1. Click handler
4. Handler complete
2. Promise callback
3. Animation frame callback
Browser rendering work
```

The exact timing of rendering opportunities is browser-controlled. `requestAnimationFrame` callbacks run as part of the rendering update, before the corresponding paint is presented.

### **What if the event handler is expensive?**

```javascript
button.addEventListener("click", () => {
  const start = performance.now();

  while (performance.now() - start < 100) {
    // Blocking work
  }

  console.log("Completed");
});
```

Consequences:

- The main thread is blocked for approximately 100ms.
- Other main-thread event handlers wait.
- Promise callbacks wait.
- Rendering opportunities are delayed.
- Input responsiveness can deteriorate.

### **Important: Microtasks can also block rendering**

```javascript
function repeatMicrotasks() {
  Promise.resolve().then(repeatMicrotasks);
}

repeatMicrotasks();
```

This creates an endless chain of microtasks.

Because the browser drains microtasks at a microtask checkpoint, rendering and other tasks can be starved.

**Senior takeaway:** Moving work into a Promise doesn't make CPU-heavy work non-blocking.

For CPU-heavy work, consider Web Workers.

## **9.&#x20;**`requestAnimationFrame`**: Smooth visual updates**

Suppose you receive many pointer movement events while dragging an object.

Updating the DOM on every event can cause unnecessary work.

A better pattern is to retain the latest pointer coordinates and update the visual position once per animation frame.

```javascript
let latestX = 0;
let latestY = 0;
let frameRequested = false;

element.addEventListener("pointermove", (event) => {
  latestX = event.clientX;
  latestY = event.clientY;

  if (frameRequested) return;

  frameRequested = true;

  requestAnimationFrame(() => {
    element.style.transform = `translate(${latestX}px, ${latestY}px)`;

    frameRequested = false;
  });
});
```

### **Why this helps**

Imagine the pointer produces 120 movement events per second while the display refreshes at 60Hz.

Without scheduling, you might perform many updates that cannot be presented individually.

With `requestAnimationFrame`, you can coalesce visual updates around rendering opportunities.

Important: `requestAnimationFrame` is not a general-purpose throttle for business logic. It is primarily useful for visual updates.

For expensive calculations, use a Worker, throttle, or another appropriate scheduling approach.

## **10. Coalesced and predicted pointer events**

These are especially relevant for drawing applications, digital whiteboards and canvas tools.

### **Coalesced events**

A browser may combine several physical pointer updates into a dispatched pointer event.

Use:

```javascript
canvas.addEventListener("pointermove", (event) => {
  const events = event.getCoalescedEvents?.() ?? [event];

  for (const point of events) {
    drawPoint(point.clientX, point.clientY);
  }
});
```

Why?

A drawing application needs accurate movement samples to preserve the stroke shape.

If you only process the latest event position, intermediate movement information may be lost.

`getCoalescedEvents()` is not universally available in every browser or environment, so feature-detect it.

### **Predicted events**

Some browsers can estimate where the pointer is likely to move next.

```javascript
canvas.addEventListener("pointermove", (event) => {
  const predicted = event.getPredictedEvents?.() ?? [];

  for (const point of predicted) {
    drawPreview(point.clientX, point.clientY);
  }
});
```

Use predicted points for temporary visual previews, not as confirmed input data.

The next actual event can differ from the prediction. Correct or replace the preview when real input arrives.

## **11. Keyboard and click event behavior**

A useful correction to your event table: `keypress` is deprecated. Prefer `keydown` and `keyup`.

Typical keyboard sequence:

```plaintext
keydown
  |
  v
input value changes (for applicable keys)
  |
  v
beforeinput / input
  |
  v
keyup
```

The precise sequence depends on the key, input type, browser and interaction.

### `click`**&#x20;is not exclusively a mouse event**

A click can also be generated through keyboard activation or assistive technology.

For example, a focused native button can be activated with Enter or Space.

This is why native HTML is important:

```javascript
<button onClick={saveData}>Save</button>
```

Prefer this over:

```javascript
<div onClick={saveData}>Save</div>
```

The native button already provides expected keyboard activation and accessibility semantics.

### **Common event distinctions**

| Event         | Purpose                                          |
| ------------- | ------------------------------------------------ |
| `pointerdown` | Pointer contact begins                           |
| `pointerup`   | Pointer contact ends                             |
| `click`       | Activation event                                 |
| `dblclick`    | Double-click activation                          |
| `input`       | Value changes during editing                     |
| `change`      | Value is committed according to control behavior |
| `beforeinput` | Before an editable value changes, when supported |
| `keydown`     | Key is pressed                                   |
| `keyup`       | Key is released                                  |

`click` should generally represent activation, not every low-level pointer movement.

## **12. React: How browser events reach React handlers**

React provides a Synthetic Event abstraction.

Example:

```javascript
function SaveButton() {
  function handleClick(event) {
    console.log(event.type);
    console.log(event.target);
    console.log(event.currentTarget);
    console.log(event.nativeEvent);
  }

  return <button onClick={handleClick}>Save</button>;
}
```

React handles event registration and dispatch through its event system.

### **Event delegation in React**

Modern React generally registers supported event listeners at the React root container and dispatches events through its component tree.

This means React does not necessarily attach a separate native browser listener for every JSX event handler.

Some events, such as `scroll`, have special handling and do not follow the ordinary bubbling behavior.

### **React event pooling: Old vs modern React**

You may see older examples containing:

```javascript
event.persist();
```

This was relevant to historical SyntheticEvent pooling behavior.

React 17+ no longer pools Synthetic Events in the old way, so `persist()` is generally unnecessary.

### **A common React performance mistake**

```javascript
function App() {
  const [position, setPosition] = React.useState({
    x: 0,
    y: 0,
  });

  return (
    <div
      onPointerMove={(event) => {
        setPosition({
          x: event.clientX,
          y: event.clientY,
        });
      }}
    >
      {position.x}, {position.y}
    </div>
  );
}
```

This updates React state for every pointer movement.

Potential consequences:

- Frequent component renders.
- Expensive child reconciliation.
- More work on the main thread.
- Poor responsiveness in complex interfaces.

For a simple visual drag, an alternative is to keep transient coordinates in a ref and update a DOM transform through `requestAnimationFrame`.

```javascript
function Draggable() {
  const elementRef = React.useRef(null);
  const positionRef = React.useRef({ x: 0, y: 0 });
  const frameRef = React.useRef(null);

  function handlePointerMove(event) {
    positionRef.current = {
      x: event.clientX,
      y: event.clientY,
    };

    if (frameRef.current !== null) return;

    frameRef.current = requestAnimationFrame(() => {
      const { x, y } = positionRef.current;

      if (elementRef.current) {
        elementRef.current.style.transform = `translate(${x}px, ${y}px)`;
      }

      frameRef.current = null;
    });
  }

  React.useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={elementRef}
      onPointerMove={handlePointerMove}
      style={{ touchAction: "none" }}
    >
      Drag area
    </div>
  );
}
```

This is a simplified visual-update example, not a complete drag-and-drop implementation. A production version also needs pointer-down state, pointer capture, pointer-up/cancel handling, correct coordinate calculations and keyboard support.

**Important trade-off:** Direct DOM updates are appropriate for isolated, transient visual state, but avoid bypassing React's ownership of DOM properties that React is also updating.

## **13. Throttle vs debounce vs requestAnimationFrame**

These three techniques solve different problems.

| Technique               | Behavior                                   | Common use                 |
| ----------------------- | ------------------------------------------ | -------------------------- |
| Throttle                | Execute at most once per interval          | Scroll tracking, analytics |
| Debounce                | Execute after activity stops               | Search input, autosave     |
| `requestAnimationFrame` | Schedule visual work for a rendering frame | Dragging, animations       |

### **Throttle example**

```javascript
function throttle(fn, delay) {
  let lastCall = 0;

  return function (...args) {
    const now = performance.now();

    if (now - lastCall >= delay) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}

window.addEventListener(
  "scroll",
  throttle(() => {
    console.log(window.scrollY);
  }, 100),
  { passive: true },
);
```

### **Debounce example**

```javascript
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

searchInput.addEventListener(
  "input",
  debounce((event) => {
    searchAPI(event.target.value);
  }, 300),
);
```

For scroll-driven visual animation, prefer `requestAnimationFrame` over an arbitrary timer where appropriate.

## **14. Common senior-level scenarios**

| #   | Scenario                                             | What you should investigate                      |
| --- | ---------------------------------------------------- | ------------------------------------------------ |
| 1   | Dragging feels laggy                                 | Pointer events, rAF, layout thrashing            |
| 2   | Scrolling freezes                                    | Long tasks, non-passive listeners                |
| 3   | Drawing lines look inaccurate                        | Coalesced pointer events                         |
| 4   | Touch scrolling cancels drawing                      | `touch-action`, `pointercancel`                  |
| 5   | Drag stops when leaving an element                   | Pointer capture                                  |
| 6   | Clicking a button triggers parent action             | Event bubbling and propagation                   |
| 7   | React component renders excessively during dragging  | State updates vs refs                            |
| 8   | UI doesn't repaint after a click                     | Long synchronous task or microtask starvation    |
| 9   | Invisible overlay blocks clicks                      | Hit testing, stacking contexts, `pointer-events` |
| 10  | Keyboard activation doesn't work                     | Native semantic elements and keyboard handling   |
| 11  | Trackpad scrolling is delayed                        | Wheel listeners and main-thread blocking         |
| 12  | Drawing preview looks smoother than confirmed stroke | Predicted vs actual pointer events               |

## **15. How to investigate input performance**

Use Chrome DevTools.

[Analiza el rendimiento del entorno de ejecución  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/C6fHemX6dtOWOCYb8SKuKHa8hqiWgOxQ_W5m29HzdPPM8nvRG-Gul8d4eNyckGIzRJKl4AwZpwAOr4sg3X5fGgFjriJVDSU1FYO4YPI4_wD_PGsZhcqohmb4eJBsIIiqYPCFSlmE9ov1BocCXXOhrcTDAzhT0pN-3ey-3matmdU?purpose=inline)

[What is INP and why you should care | Sentry](https://images.openai.com/static-rsc-4/SMoMpzMd5puZ7cZzXtICBgHZbKz4bSZtk0ojLombHIRMq3FQdx0sqp1gdZsO5Jb4QgyFN_712jSmRjLZvqlgj0blDRc5J3DgU7OAUZGa4BQjtXReEWVTya0olPXGHLWCFvjSksDOK0n0e4CamYyWnbcKScEl9EQvacQM7tzvP7A?purpose=inline)

[Using Chrome Profiler to Fix Performance Issues](https://images.openai.com/static-rsc-4/5SYOPieKVZPjeJZzCn1fVmvtr9p05qsusz68kbuuA2eAh0lM9C-I0tgXA5iFPfZmf_C30hlWsONN4MZywon8dcZ8wLbmRef9X0mLyzgCH7L3VGWMxa6y-2DGIuZUcM1x9HKgafB-8auA9aLvVDy-1WagkQXfRgd2cWLNjgC_WSU?purpose=inline)

[What's new in DevTools, Chrome 132  |  Blog  |  Chrome for Developers](https://images.openai.com/static-rsc-4/-TMY5so-65ntnG_apJHY26VDpcHGNiIEdclCeq0kst_sQRXQUx4jcy55--h8h_MWRosgSG60JAJAR1zeAgcBLt9rxyVaF4eWoIRPlPkQ9MnCWDVYidZV7s6msTPzSF_ZYE4UWaeTQeUxUFXaJJtF9PQ7G8wgSK4-jdkcE69mwMA?purpose=inline)

12

| Tool                    | What to inspect                               |
| ----------------------- | --------------------------------------------- |
| Performance panel       | Input delay, event handlers, long tasks       |
| Main thread flame chart | Expensive JavaScript                          |
| Event Timing API        | Interaction processing latency                |
| Rendering panel         | Paint flashing and frame performance          |
| React Profiler          | Component render and commit costs             |
| Performance Monitor     | CPU, FPS, DOM nodes and other runtime signals |

### **Important metric: INP**

Interaction to Next Paint (INP) measures responsiveness across interactions during a page visit.

An interaction's latency can be understood through three parts:

1. Input delay: time before the event handler begins.
2. Processing duration: time spent executing event handlers.
3. Presentation delay: time until the next frame is presented.

**Interaction latency**

Input delayProcessingPresentation

Illustrative proportions, not actual measured timings.

INP guidance:

| INP                         | Assessment        |
| --------------------------- | ----------------- |
| 200ms or less               | Good              |
| More than 200ms up to 500ms | Needs improvement |
| More than 500ms             | Poor              |

## **16. Important corrections to your original cheat sheet**

| Original statement                                        | More accurate explanation                                                                                      |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Browser always performs hit testing before event creation | Conceptually useful, but implementation can involve different browser threads and cached rendering information |
| Default action always happens after JavaScript            | Default actions have event-specific timing and coordination                                                    |
| All scrolling happens on the main thread                  | Eligible scrolling can happen asynchronously on the compositor                                                 |
| Pointer Events are always faster                          | They provide a unified API; performance depends on implementation                                              |
| Passive scroll listeners improve scrolling                | Passive matters primarily for potentially blocking, cancelable events such as touch and wheel                  |
| `touch-action: manipulation` disables all zoom            | It disables certain additional gestures, not pinch zoom                                                        |
| Every pointer movement triggers a separate event          | Events may be coalesced                                                                                        |
| Promises make work asynchronous                           | Promise callbacks are microtasks; CPU-heavy work still blocks the main thread                                  |
| `requestAnimationFrame` executes after paint              | It executes during the rendering update, before the corresponding paint is presented                           |

## **17. Final revision checklist**

## **Browser Input Pipeline**

0 of 16 completed

0%

Understand main thread vs compositor thread

Understand hit testing and stacking contexts

Know capture, target and bubble phases

Understand target vs currentTarget

Know stopPropagation vs preventDefault

Use Pointer Events for cross-device interactions

Implement pointer capture for dragging

Handle pointercancel

Choose touch-action deliberately

Use passive listeners when appropriate

Use requestAnimationFrame for visual updates

Understand throttle vs debounce

Know coalesced vs predicted events

Avoid unnecessary React state updates during pointer movement

Profile interaction latency and INP

Test keyboard, touch, mouse and pen interactions

**The central principle:** A responsive interface is not just about fast JavaScript. It requires efficient input handling, minimal main-thread blocking, appropriate browser gesture handling, efficient rendering and accessible interaction patterns.

For senior React interviews, the most valuable practical exercise is implementing a **drag-and-drop component with Pointer Events, pointer capture,&#x20;**`touch-action`**,&#x20;**`requestAnimationFrame`**, cancellation handling and keyboard accessibility**.
