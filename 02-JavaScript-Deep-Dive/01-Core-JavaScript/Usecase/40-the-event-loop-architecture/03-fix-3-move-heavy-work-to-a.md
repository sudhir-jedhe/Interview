# Fix 3: Move Heavy Work to a Web Worker

#### Fix 3: Move Heavy Work to a Web Worker

If the computation is purely CPU-bound, move it off the main thread entirely using a **Web Worker**. Web Workers run on a separate background thread, preventing any impact on UI responsiveness regardless of workload size.
