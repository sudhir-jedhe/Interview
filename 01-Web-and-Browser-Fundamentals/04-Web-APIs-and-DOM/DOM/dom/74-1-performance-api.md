# 1. Performance API

## Why?

The browser already exposes timing information.

No heavy profiling needed.

### Navigation Timing

```javascript
const navigation = performance.getEntriesByType("navigation")[0];

console.log(navigation.domContentLoadedEventEnd);
```

Measures:

```text
TTFB
DOM Load
Page Load
Resource Timing
```

---

## Measure Custom DOM Operations

```javascript
performance.mark("grid-start");

renderGrid();

performance.mark("grid-end");

performance.measure("grid-render", "grid-start", "grid-end");
```

Output:

```text
Grid Render Time
```

with very little overhead.

---

