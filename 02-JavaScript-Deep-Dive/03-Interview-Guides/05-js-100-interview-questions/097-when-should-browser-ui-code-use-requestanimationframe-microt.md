# Question 97: When should browser UI code use requestAnimationFrame(), microtasks, or timer

### Question 97: When should browser UI code use `requestAnimationFrame()`, microtasks, or timers?

- **Category:** Comparison | **Level:** Advanced
- **Direct Answer:** Use **microtasks** for immediate state/ordering consistency before the current turn finishes, `requestAnimationFrame()` for visual DOM/canvas updates synced to the browser's next paint frame, and **timers** (`setTimeout`) for deferred background tasks.
- **Detailed Explanation:**
- **`queueMicrotask` / `Promise.then`:** Runs before paint; ideal for batching synchronous state updates (like Vue/React scheduler flushes).
- **`requestAnimationFrame(cb)`:** Fires once right before the browser's style/layout/paint step (~60–120 Hz), automatically pausing in background tabs.
- **`setTimeout(cb, ms)`:** Enqueues a future macrotask subject to timer clamping (minimum ~4 ms when nested) and never aligned with display refresh cycles.

- **Example:**

```javascript
function animateProgress(el, targetWidth) {
  requestAnimationFrame(() => {
    el.style.transform = `scaleX(${targetWidth})`;
  });
}
```

- **Performance Trap:** Running animations inside `setTimeout` causes frame jitter; running heavy loops inside microtasks blocks rendering completely.

---

