# 2. Long Tasks API

## Why?

Users complain:

```text
Page freezes
Scrolling lags
Clicks delayed
```

Often caused by:

```text
Main Thread Blocking
```

---

## Detect Long Tasks

```javascript
new PerformanceObserver((list) => {
  list.getEntries().forEach((entry) => {
    console.log(entry.duration);
  });
}).observe({
  type: "longtask",
  buffered: true,
});
```

Long task:

```text
> 50ms
```

indicates:

```text
Heavy JS
Large DOM updates
Layout Thrashing
Expensive Rendering
```

---

## Production Use

Send only:

```json
{
  "page": "/grid",
  "longTask": 320
}
```

instead of full traces.

Keeps monitoring lightweight.

---

