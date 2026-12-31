# Why can long-running tasks freeze the UI?

#### 6. Why can long-running tasks freeze the UI?

The browser's layout engine, reflow calculation, paint operations, and event processing share the exact same single main thread as JavaScript execution.

If a JavaScript task runs continuously for longer than $16.6\text{ms}$ (the time frame budget for $60\text{ FPS}$ rendering), the browser cannot repaint the screen, process mouse clicks, or respond to user scrolling, resulting in a frozen UI.

```javascript
function heavyCompute() {
  // Synchronous loop running 5 billion iterations on the main thread
  for (let i = 0; i < 5000000000; i++) {}
}

document.getElementById('btn').addEventListener('click', () => {
  heavyCompute(); // Freezes the entire webpage while executing
});

```

---

