# Step 3: Measure DOM Rendering

Instrument expensive UI operations.

```javascript
performance.mark("grid-start");

renderGrid();

performance.mark("grid-end");

performance.measure("grid-render", "grid-start", "grid-end");
```

Track:

```text
Grid Render Time
Search Render Time
Dashboard Render Time
Modal Open Time
```

using custom measurements. `PerformanceObserver` supports observing mark/measure events. [2](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceObserver)[5](https://developer.mozilla.org/docs/Web/API/PerformanceObserver/PerformanceObserver)

---

