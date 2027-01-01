# Updated project

Implemented

 The PixelLab project now includes a floating **Performance Monitor** overlay.

**Updated project**

Download React Image Editor with Performance Monitor

### **What's included**

**Performance Monitor**

Live metrics

**FPS**

Rolling 1-second frame-rate estimate

**Long tasks**

Count, total duration and maximum duration

**Memory snapshot**

Used JS heap, allocated heap and heap limit, when supported by the browser.

### **Implementation details**

| File                                | Responsibility                             |
| ----------------------------------- | ------------------------------------------ |
| `hooks/usePerformanceMetrics.js`    | Collects FPS, long-task and memory metrics |
| `components/PerformanceMonitor.jsx` | Floating monitor UI                        |
| `App.jsx`                           | Toggle monitor visibility                  |
| `styles.css`                        | Overlay styling and responsive layout      |

### **Important browser limitations**

- Long tasks use `PerformanceObserver` and the Long Tasks API.
- Memory uses `performance.memory`, a non-standard Chromium-specific API.
- Unsupported metrics display as unavailable rather than fabricated values.
- Observers, intervals and animation frames are cleaned up when the overlay closes.

### **Run locally**

```bash
npm install
npm run dev
```

**Validation:** ZIP integrity and the metrics hook's JavaScript syntax were checked. The Vite production build remains unverified because dependencies were not installed in this environment.
