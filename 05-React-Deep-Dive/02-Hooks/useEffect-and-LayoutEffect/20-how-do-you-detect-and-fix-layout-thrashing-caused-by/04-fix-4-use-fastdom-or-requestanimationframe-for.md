# Fix 4: Use FastDOM or requestAnimationFrame for Synchronized Writes

#### Fix 4: Use FastDOM or `requestAnimationFrame` for Synchronized Writes

If you must calculate and apply styles based on dynamic sibling measurements across uncoordinated components, schedule writes for the next animation frame:

```js
useLayoutEffect(() => {
  if (!nodeRef.current) return;

  // 1. Synchronous Read
  const rect = nodeRef.current.getBoundingClientRect();

  // 2. Scheduled Write in rAF
  requestAnimationFrame(() => {
    if (nodeRef.current) {
      nodeRef.current.style.transform = `translate3d(${rect.left}px, 0, 0)`;
    }
  });
}, []);
```

---

### Geometry Read Triggers Reference

Avoid calling these read properties immediately after DOM writes or state updates:

| Category                | Layout-Triggering Properties / Methods                                                  |
| ----------------------- | --------------------------------------------------------------------------------------- |
| **Box Metrics**         | `offsetWidth`, `offsetHeight`, `offsetTop`, `offsetLeft`, `clientWidth`, `clientHeight` |
| **Scroll Metrics**      | `scrollWidth`, `scrollHeight`, `scrollTop`, `scrollLeft`                                |
| **Bounding Rects**      | `getBoundingClientRect()`, `getClientRects()`                                           |
| **Computed Styles**     | `window.getComputedStyle(element)` (forces layout if reading geometric properties)      |
| **Focus / Scroll APIs** | `element.focus()`, `element.scrollIntoView()`, `window.scrollTo()`                      |
