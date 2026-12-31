# Architect-Level Interview Answer

> Memory leaks in React applications commonly occur when event listeners, timers, or closures continue to hold references after components have unmounted. My strategy is to ensure every `useEffect` has a corresponding cleanup function that removes listeners, clears timers, aborts requests, and unsubscribes from external resources. In production, I monitor heap growth, user-session performance degradation, crash frequency, and repeated navigation cycles. For closures, I minimise captured variables, avoid retaining DOM nodes or large datasets, clean up listeners and timers promptly, and verify memory behaviour using heap snapshots and detached element analysis during performance testing.

### 19

**A page memory footprint keeps increasing after navigation. Walk me through your debugging strategy.**

