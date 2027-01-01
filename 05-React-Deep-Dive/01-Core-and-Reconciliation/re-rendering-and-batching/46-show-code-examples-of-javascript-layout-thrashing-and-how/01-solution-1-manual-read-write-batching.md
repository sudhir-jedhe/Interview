# Solution 1: Manual Read/Write Batching

### Solution 1: Manual Read/Write Batching

Separate the loop into two distinct phases: read all geometric values first (when layout is clean), then apply all style modifications.

```javascript
//  GOOD: Batch all reads first, then batch all writes (1 reflow)
const boxes = document.querySelectorAll('.box');

// Phase 1: BATCH READS (Clean layout, no recalculation needed)
const newWidths = Array.from(boxes).map((box) => box.offsetWidth + 10);

// Phase 2: BATCH WRITES (Browser queues all updates together)
boxes.forEach((box, index) => {
  box.style.width = `${newWidths[index]}px`;
});

```

* **Pipeline behavior:** `Read -> Read -> Read -> Write -> Write -> Write -> (Single Reflow at frame end)`

---

