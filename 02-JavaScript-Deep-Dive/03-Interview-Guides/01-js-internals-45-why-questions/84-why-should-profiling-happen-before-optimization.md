# Why should profiling happen before optimization?

## **39. Why should profiling happen before optimization?**

Because performance problems are not always where developers expect them to be.

For example:

- The API might be slow, not React.
- JavaScript execution might be blocking rendering.
- Images might be too large.
- The DOM might be too large.
- A third-party library might dominate bundle size.

Tools:

| Tool                    | Purpose                       |
| ----------------------- | ----------------------------- |
| React DevTools Profiler | Component rendering           |
| Chrome Performance      | Main-thread and browser work  |
| Chrome Memory           | Heap and memory leaks         |
| Chrome Network          | Requests and resource loading |
| Lighthouse              | Page performance audits       |
| Coverage                | Unused CSS and JavaScript     |

**Senior principle:** Measure, identify the bottleneck, optimize, and measure again.

