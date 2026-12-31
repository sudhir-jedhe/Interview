# Architect-Level Answer (2 Minutes)

> For production monitoring, I implement Real User Monitoring using the browser's `PerformanceObserver`, Performance API, Long Tasks API, and Core Web Vitals collection. Metrics are sampled, batched, and sent asynchronously to a monitoring backend using low-overhead mechanisms such as `sendBeacon`. I track LCP, INP, CLS, long tasks, custom render timings, and high-cost UI operations such as grid rendering. To minimize DOM bottlenecks, I focus on virtualization, reducing DOM size, avoiding layout thrashing, batching DOM updates, using `requestAnimationFrame`, preferring `transform` and `opacity` for animations, applying CSS containment, and continuously monitoring production metrics for regressions. Lighthouse is used in CI/CD, while RUM provides real-world performance visibility from actual users. [2](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceObserver)[3](https://unpacked.danielhowells.com/performance/performance-observer)[4](https://developer.chrome.com/blog/performance-observer/)

---

### 6

**What are the trade-offs between using `DocumentFragment`, Virtual DOM, and direct DOM updates?** [[projectpractical.com]](https://www.projectpractical.com/document-object-model-interview-questions-and-answers/), [[Masterclas...: July'26 | Meeting]](https://teams.microsoft.com/l/meeting/details?eventId=AAMkAGMxMjI2OWVkLWU0NzItNGZhMS04MWEyLWU0MTBmNzhiZjM3NAFRAAgI3uBxrrHAAEYAAAAAXK7K1kVmlUyuqsmSw-3huAcA65BX0zds3kuv4N8YqlYGvQAAAAABDQAA65BX0zds3kuv4N8YqlYGvQAChF1zKQAAEA%3d%3d)

