# Method 1: Real-Time Monitoring with the Performance Monitor

### Method 1: Real-Time Monitoring with the Performance Monitor

The **Performance Monitor** displays live, real-time system metrics—including JS Heap size, CPU usage, DOM nodes, and layout recalculations—updating continuously as you interact with the page.

#### Step-by-Step Setup

1. Open Chrome DevTools (`F12` or `Cmd+Option+I`).
2. Open the Command Menu (`Cmd+Shift+P` on Mac, `Ctrl+Shift+P` on Windows/Linux).
3. Type **"Performance Monitor"** and select **Show Performance Monitor**.
4. Check the metrics you want to track live:

* **JS Heap Size:** Total memory allocated for JavaScript objects.
* **DOM Nodes:** Total number of active nodes in memory (useful for detecting detached nodes).
* **JS Event Listeners:** Total attached event handlers.

```text
┌─────────────────────────────────────────────────────────┐
│ Performance Monitor                                     │
├─────────────────────────────────────────────────────────┤
│ JS Heap size: 24.5 MB   [📈───────────────────────────] │
│ DOM Nodes: 1,420         [📈───────────────────────────] │
│ JS event listeners: 85   [📈───────────────────────────] │
└─────────────────────────────────────────────────────────┘

```

#### How to Analyze the Live Graph

* **Healthy Pattern (Sawtooth Wave):** Memory rises as operations occur, then drops sharply when Garbage Collection (GC) sweeps. The baseline resting point remains flat.
* **Leaking Pattern (Staircase Upward):** Memory rises, drops slightly during GC, but each drop lands at a **higher baseline** than the previous one. Over several user interactions, the graph trends strictly upward.

---

