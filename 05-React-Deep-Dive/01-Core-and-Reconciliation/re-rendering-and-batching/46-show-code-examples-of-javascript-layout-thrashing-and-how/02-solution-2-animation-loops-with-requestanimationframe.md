# Solution 2: Animation Loops with requestAnimationFrame

### Solution 2: Animation Loops with `requestAnimationFrame`

When animating or handling high-frequency events (like scroll or resize), defer the write step to `requestAnimationFrame` (rAF) so updates synchronize directly with the screen refresh cycle.

```javascript
//  GOOD: Measuring in event loop, mutating inside rAF
const boxes = document.querySelectorAll('.box');

function updateLayoutOnScroll() {
  // 1. READ: Measure immediately in the event handler
  const scrollY = window.scrollY;
  const updates = Array.from(boxes).map((box) => {
    return {
      element: box,
      targetTop: box.offsetTop + scrollY * 0.1
    };
  });

  // 2. WRITE: Defer all DOM mutations to the next frame
  requestAnimationFrame(() => {
    updates.forEach(({ element, targetTop }) => {
      element.style.transform = `translateY(${targetTop}px)`;
    });
  });
}

window.addEventListener('scroll', updateLayoutOnScroll, { passive: true });

```

---

### Common Layout-Triggering Properties

Keep these grouped together to avoid accidental flushes:

| Category           | Properties / Methods that Force Synchronous Layout                                           |
| ------------------ | -------------------------------------------------------------------------------------------- |
| **Box Metrics**    | `offsetWidth`, `offsetHeight`, `offsetTop`, `offsetLeft`, `clientWidth`, `clientHeight`      |
| **Scroll Metrics** | `scrollTop`, `scrollLeft`, `scrollWidth`, `scrollHeight`                                     |
| **Methods**        | `getBoundingClientRect()`, `getClientRects()`, `getComputedStyle()`, `scrollBy()`, `focus()` |
