## **45. Why does SSR improve SEO?**

Server-side rendering sends HTML containing meaningful page content before the browser executes all client-side JavaScript.

This can help search engines and other crawlers discover page content.

Example:

**Client-side rendering:**

```html
<div id="root"></div>
```

The page content appears after JavaScript executes.

**Server-side rendering:**

```html
<div id="root">
  <h1>Pizza House</h1>
  <p>Italian restaurant</p>
</div>
```

Benefits:

- Earlier meaningful HTML.
- Better initial content availability.
- Potentially improved search indexing.
- Better sharing previews when metadata is rendered correctly.

SSR does not automatically guarantee better SEO or faster interaction. Metadata, crawlability, content quality, server response time, and hydration performance all matter.

# **Final revision table**

| Questions | Main interview topic                    |
| --------- | --------------------------------------- |
| 1–6       | React rendering and reconciliation      |
| 7–10      | Memory, Context, virtualization         |
| 11–15     | Browser rendering and animation         |
| 16–18     | Event loop and JavaScript execution     |
| 19–22     | SSR, hydration, code splitting          |
| 23–26     | Hooks, effects, async requests          |
| 27–29     | DOM architecture and prop drilling      |
| 30–32     | Fiber and concurrent rendering          |
| 33–35     | Compositing and rendering pipeline      |
| 36–40     | Caching, effects, profiling             |
| 41–45     | Browser optimization and advanced React |

# **Senior React interview challenge**

Try these five practical scenarios:

**Senior interview practice**

5/5 answers revealed

**1. A cart count changes, and all 10,000 restaurant cards render again. How would you fix it?**

Move cart state away from the restaurant-list subtree, split Context by update frequency, use selector-based subscriptions where necessary, and profile expensive cards before applying React.memo.

Hide answer

**2. The UI freezes while filtering 50,000 restaurant records. What architecture would you choose?**

Server-side filtering and pagination for large datasets. If client-side computation is required, use a Web Worker, deferred updates, and virtualized rendering.

Hide answer

**3. An animation drops frames while scrolling. How do you debug it?**

Record a Chrome Performance trace, inspect long tasks, layout and paint activity, check scroll handlers, avoid forced layout, and use transforms or requestAnimationFrame where appropriate.

Hide answer

**4. Your SSR page works in development but reports hydration mismatches in production.**

Compare server and initial client output. Look for timestamps, random values, locale differences, browser-only APIs, different data and invalid HTML nesting. Make initial rendering deterministic.

Hide answer

**5. The order-tracking page gets slower after 30 minutes.**

Inspect heap snapshots, WebSocket subscriptions, event listeners, timers and retained messages. Bound event history, clean up subscriptions, and profile repeated rendering.

Hide answer

**Key takeaway:** A senior React developer should understand three layers together:

1. **React:** Rendering, reconciliation, state, Fiber, scheduling.
2. **JavaScript:** Closures, event loop, asynchronous execution, memory.
3. **Browser:** DOM, layout, paint, compositing, networking.

Most real-world frontend performance problems happen at the boundaries between these three layers.
