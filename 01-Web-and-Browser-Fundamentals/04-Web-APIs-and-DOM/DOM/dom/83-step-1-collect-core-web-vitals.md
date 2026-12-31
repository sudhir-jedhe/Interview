# Step 1: Collect Core Web Vitals

Monitor:

```text
LCP
INP
CLS
```

These represent:

```text
Loading
Responsiveness
Layout Stability
```

which directly correlate with user experience. [1](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/Java_Interview_Notes.pdf?web=1)[3](https://unpacked.danielhowells.com/performance/performance-observer)

### Example

```javascript
const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    sendMetric({
      metric: "LCP",
      value: entry.startTime,
    });
  }
});

observer.observe({
  type: "largest-contentful-paint",
  buffered: true,
});
```

`PerformanceObserver` provides asynchronous observation with low overhead. [2](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceObserver)[4](https://developer.chrome.com/blog/performance-observer/)

---

