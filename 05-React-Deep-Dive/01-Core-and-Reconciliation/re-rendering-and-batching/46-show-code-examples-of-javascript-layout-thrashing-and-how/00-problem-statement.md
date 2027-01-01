# The Anti-Pattern: Layout Thrashing

Layout thrashing occurs when JavaScript repeatedly interleaves **DOM reads** (requesting layout metrics) and **DOM writes** (modifying styles or structure). This forces the browser to recalculate layout synchronously on every iteration instead of waiting to batch changes at the end of the frame.

---

### The Anti-Pattern: Layout Thrashing

In this example, every time `box.offsetWidth` is read after changing `box.style.width`, the browser must immediately run a full synchronous reflow to compute the new geometric width.

```javascript
// ❌ BAD: Read/Write interleaving in a loop (Forces N reflows)
const boxes = document.querySelectorAll('.box');

boxes.forEach((box) => {
  // 1. READ: Forces the browser to flush pending layout changes
  const currentWidth = box.offsetWidth; 

  // 2. WRITE: Invalidates the layout again
  box.style.width = `${currentWidth + 10}px`; 
});

```

* **Pipeline behavior:** `Write -> Read (Forced Reflow) -> Write -> Read (Forced Reflow) ...`

---

