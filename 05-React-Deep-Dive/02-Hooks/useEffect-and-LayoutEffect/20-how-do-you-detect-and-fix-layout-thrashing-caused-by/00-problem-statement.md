# Detecting Layout Thrashing

**Layout thrashing** (forced synchronous layout) occurs when JavaScript repeatedly interleaves reading geometric properties from the DOM with writing modifications back to the DOM.

Because `useLayoutEffect` runs synchronously immediately after React commits DOM mutations but **before the browser paints**, layout thrashing inside this hook forces the browser engine to perform costly reflow calculations synchronously on the main thread, causing severe frame drops and poor **Interaction to Next Paint (INP)** scores.

---

### 1. Detecting Layout Thrashing

**Using Chrome DevTools Performance Panel**

1. Open DevTools $\to$ **Performance** tab.
2. Record an interaction that triggers your `useLayoutEffect` or causes UI stutters.
3. Look for the following indicators in the timeline:

- **Red Triangle Warnings:** Tasks marked with **"Forced Reflow"** or **"Forced Synchronous Layout"**.
- **Staircase Patterns:** Repeated, interleaved blocks alternating between **"Recalculate Style"** and **"Layout"** within a single JavaScript call stack.
- Clicking the warning highlights the exact JavaScript line performing the forced measurement.

---

### 2. Common Causes & Anti-Patterns

**Anti-Pattern A: Interleaved Read-Write Loops**

Reading DOM geometry, updating state or styles, and immediately reading again inside a loop or parent-child hierarchy forces the browser to recalculate layout on every iteration.

```js
// ❌ BAD: Forces layout reflow on every item in the loop
useLayoutEffect(() => {
  cardsRef.current.forEach((card) => {
    const width = card.offsetWidth; // 1. READ (Forces Layout)
    card.style.height = `${width * 1.5}px`; // 2. WRITE (Invalidates Layout)
  });
}, []);
```

**Anti-Pattern B: Nested Components Triggering Cascading Reflows**

When parent and child components both execute `useLayoutEffect`, cascading layout reads can occur:

1. Parent writes to DOM $\to$ layout invalidated.
2. Child reads `offsetWidth` $\to$ **Forced Reflow #1**.
3. Child sets state $\to$ React writes to DOM $\to$ layout invalidated again.
4. Sibling reads `getBoundingClientRect()` $\to$ **Forced Reflow #2**.

---

### 3. Practical Fixes
