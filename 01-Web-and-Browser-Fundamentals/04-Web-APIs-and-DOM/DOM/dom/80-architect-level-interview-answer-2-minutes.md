# Architect-Level Interview Answer (2 Minutes)

> In production, I avoid heavyweight profiling because it can impact users. Instead, I rely on browser-native APIs and Real User Monitoring. I use the Performance API to measure navigation timing and custom rendering milestones, the Long Tasks API to identify main-thread blocking and expensive DOM work, and Web Vitals such as LCP, INP, and CLS to understand actual user experience. These metrics are sampled and sent asynchronously to monitoring platforms for dashboards and alerts. Lighthouse is valuable, but I use it primarily in development, CI/CD pipelines, and synthetic monitoring to catch regressions before release. My overall strategy is to combine lightweight browser instrumentation in production with Lighthouse-based performance audits in pre-production environments. [1](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/Java_Interview_Notes.pdf?web=1)[2](https://web.dev/articles/optimize-vitals-lighthouse)[3](https://qaskills.sh/blog/performance-monitoring-testing-guide)

# Architect Question

## Explain how to implement Real User Monitoring (RUM) for DOM performance and list best practices for minimizing production DOM bottlenecks

---

