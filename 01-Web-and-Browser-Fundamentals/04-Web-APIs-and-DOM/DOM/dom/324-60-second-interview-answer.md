# 60-Second Interview Answer

> For common memory leaks, I first ensure proper cleanup of event listeners, timers, asynchronous requests, WebSockets, and observers. In React, every `useEffect` that creates a side effect should return a cleanup function. To monitor memory over long sessions, I use Chrome or Edge DevTools Performance Monitor, heap snapshots, and detached element analysis. I run repeated navigation tests and verify that heap usage, DOM node count, and listener count stabilise over time. If memory continuously grows after garbage collection cycles, I inspect retained objects and retainer chains to identify the exact source of the leak. [7](https://persistentsystems.sharepoint.com/sites/allcompany/Shared%20Documents/Apps/Yammer/ninad_madhav-PSL%20Format%202.pdf?web=1)

---

## System Design + DOM

### 20

**Design the front-end architecture for a trading dashboard updating 10,000 DOM elements every second.**

**Expected Discussion**

- Virtualization
- Web Workers
- requestAnimationFrame
- Batching
- Memoization
- Incremental Rendering

---

