# Why can Promise chains block rendering?

#### 4. Why can Promise chains block rendering?

The Event Loop continuously drains the **entire Microtask Queue until it is completely empty** before yielding control back to the browser's Rendering Pipeline or moving to a Macrotask.

If a microtask recursively enqueues another microtask, the queue never empties, starving the event loop and completely blocking UI rendering and user input.

```javascript
// ⚠️ WARNING: Infinite microtask loop that completely freezes the UI thread
function infiniteMicrotasks() {
  Promise.resolve().then(() => {
    infiniteMicrotasks(); // Keeps adding to the microtask queue
  });
}

// Un-commenting this will permanently freeze the browser tab:
// infiniteMicrotasks();

```

---

