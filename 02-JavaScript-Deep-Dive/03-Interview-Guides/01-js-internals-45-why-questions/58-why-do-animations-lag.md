# Why do animations lag?

## **13. Why do animations lag?**

Animations can lag when the browser cannot produce frames within the available frame budget.

At 60 Hz, the target is approximately 16.67 ms per frame.

Common reasons:

- Expensive JavaScript.
- Forced layouts.
- Large paint areas.
- Excessive DOM nodes.
- Heavy shadows and filters.
- Too many simultaneously animated elements.

Use Chrome DevTools Performance to inspect dropped frames and long tasks.

