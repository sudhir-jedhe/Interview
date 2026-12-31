# **Part 10: Senior interview quick-reference**

The 120 questions can be organized into 12 important skill areas.

| Skill area             | Questions | What interviewers evaluate               |
| ---------------------- | --------- | ---------------------------------------- |
| JavaScript engine      | 1–10      | Event loop, V8, memory, optimization     |
| Browser rendering      | 11–25     | DOM, layout, paint, compositing          |
| React internals        | 26–45     | Fiber, reconciliation, hooks, scheduling |
| Memory and profiling   | 46–55     | Heap, leaks, GC, performance tools       |
| Networking and loading | 56–70     | HTTP, caching, bundles, SSR              |
| CSS internals          | 71–82     | Layout, specificity, containment         |
| Security               | 83–90     | XSS, CSP, CORS, supply chain             |
| Frontend system design | 91–100    | Architecture and scalability             |
| Input responsiveness   | 101–110   | Latency, scheduling, virtualization      |
| Rendering diagnostics  | 111–118   | FPS, rasterization, tooling              |
| UX performance         | 119–120   | Interaction design and architecture      |

## **The 15 most important practical exercises**

These are particularly useful to implement rather than only memorize.

**Advanced frontend practice tracker**

0/15 completed

Build a 100,000-row virtualized transaction table

Build a dashboard with 50 independent API widgets

Implement a WebSocket market-price store with selectors

Create a React search with debounce and request cancellation

Build a Web Worker for CPU-intensive filtering

Implement an offline-first data synchronization queue

Build a notification system with reconnect and deduplication

Implement an optimistic cart with operation-level rollback

Create a reusable accessible design system

Build a performance-monitoring overlay

Find and fix a detached DOM memory leak

Diagnose forced synchronous layout with DevTools

Build route-based code splitting with error boundaries

Implement an accessible virtualized list

Create a production Web Vitals monitoring architecture

## **How to answer these questions in a senior interview**

Use this five-step answer framework:

**1. Definition:** Explain the concept in one or two sentences.

**2. Internal working:** Explain what JavaScript, React or the browser does.

**3. Production scenario:** Give a realistic example.

**4. Debugging:** Explain which tools and metrics you would inspect.

**5. Optimization:** Explain the solution and its trade-offs.

For example, if asked _"Why is my React dashboard slow?"_, a strong answer would be:

> I would first determine whether the bottleneck is JavaScript execution, React rendering, browser layout and paint, network latency or memory pressure. I'd record a Chrome Performance trace, inspect long tasks and frame timing, and use React Profiler to identify expensive component commits. Then I'd optimize the actual bottleneck using techniques such as virtualization, selector-based subscriptions, request batching, memoization where justified, or Web Workers for CPU-heavy calculations. Finally, I'd verify the improvement using production-like data and real-user performance metrics.

**The key difference between a mid-level and senior frontend developer:** a mid-level developer can implement the feature; a senior developer can explain its internal behavior, diagnose why it fails under production load, and choose an optimization without introducing new problems.
