# 08-break-a-long-running-javascript-task-into-non-blocking — Multiple Solutions (4 Approaches)

> Split from `08-break-a-long-running-javascript-task-into-non-blocking.md` into separate solution files (**SHA-256 verified, 0 bytes lost**).
> Back to parent folder: [../README.md](../README.md)

| # | File | Solution / Approach | Size |
| :-: | :--- | :--- | ---: |
| 0 | [00-problem-statement.md](00-problem-statement.md) | Problem Statement & Overview | 154 B |
| 1 | [01-method-1-modern-native-standard-scheduler-yield.md](01-method-1-modern-native-standard-scheduler-yield.md) | Method 1: Modern Native Standard (`scheduler.yield()`) | 1.0 KB |
| 2 | [02-method-2-deadline-driven-chunking-with-requestidlecallba.md](02-method-2-deadline-driven-chunking-with-requestidlecallba.md) | Method 2: Deadline-Driven Chunking with `requestIdleCallback` | 881 B |
| 3 | [03-method-3-frame-budgeting-with-requestanimationframe-perf.md](03-method-3-frame-budgeting-with-requestanimationframe-perf.md) | Method 3: Frame Budgeting with `requestAnimationFrame` + `performance.now()` | 677 B |
| 4 | [04-method-4-offloading-to-a-web-worker.md](04-method-4-offloading-to-a-web-worker.md) | Method 4: Offloading to a Web Worker (True Multi-Threading) | 1.7 KB |
