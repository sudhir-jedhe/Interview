# Architect-Level Interview Answer

> To prevent memory leaks, I always ensure that event listeners, timers, subscriptions, and async operations have explicit cleanup paths. I use Chrome or Edge DevTools Memory profiling with heap snapshots and detached element analysis to identify retained objects and detached DOM nodes. For timer-related leaks, I store timer IDs, clear intervals and timeouts during component unmount, cancel pending requests, and avoid long-running background work without cleanup. In React, every `useEffect` that creates a listener, timer, subscription, or side effect should return a cleanup function.

