# Method 3: Auditing Retained Closures in Memory Heap Snapshots

### Method 3: Auditing Retained Closures in Memory Heap Snapshots

If you are debugging a memory leak caused by retained closures:

1. Open the **Memory** tab in DevTools.
2. Select **Heap snapshot** $\rightarrow$ Click **Take snapshot**.
3. In the **Class filter** box, type `Closure` or `system / Context`.
4. Expand `(closure)` to see all retained function scopes and trace their retainers tree to find what object or event listener is preventing garbage collection.
