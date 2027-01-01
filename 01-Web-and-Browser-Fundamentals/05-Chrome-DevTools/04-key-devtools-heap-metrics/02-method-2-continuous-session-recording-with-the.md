# Method 2: Continuous Session Recording with the Performance Panel

### Method 2: Continuous Session Recording with the Performance Panel

If you need to correlate JS Heap growth with specific user events, network calls, or long tasks over a longer recording window, use the **Performance Panel Memory Track**.

#### Step-by-Step Workflow

1. Open DevTools $\rightarrow$ **Performance** tab.
2. Check the **Memory** checkbox in the top configuration bar.
3. Click the **Record** button (or press `Cmd+E` / `Ctrl+E`).
4. Perform a series of repeated user actions (e.g., opening/closing a modal 10 times, filtering a table repeatedly, or scrolling through a dynamic feed).
5. Periodically click the **Collect Garbage** (trash can icon) in DevTools to force GC passes.
6. Click **Stop** to end the recording.

```text
Top Config Bar: [ 🔘 Record ] [ 🧹 Collect Garbage ]  ☑️ Memory  ☑️ Screenshots

```

#### Interpreting the Performance Memory Chart

The recording generates a **JS Heap timeline chart** below the main flamechart:

```text
JS Heap Line Chart:
  ▲
  │     /|    /|    /|    /|    <-- Sawtooth pattern (Healthy GC)
  │    / |   / |   / |   / |
  │   /  |  /  |  /  |  /  |
  └──┴───┴─┴───┴─┴───┴─┴───┴───► Time
  
  ▲        /|    /|    /|
  │       / |   / |   / |
  │      /  |  /  |  /  |       <-- Climbing Baseline (Memory Leak!)
  │     /   |_/   |_/   |
  └──┴─┴─────┴─────┴─────┴─────► Time

```

1. **Select the Leaking Time Window:** Look for regions where the blue line (JS Heap) or green line (DOM Nodes) steps upward without returning to baseline.
2. **Highlight the Region:** Click and drag on the timeline to zoom into that specific interaction window.
3. **Inspect the Flamechart:** Look at the main thread tracks above to see which functions, event callbacks, or React component renders executed right before the baseline elevated.

---

