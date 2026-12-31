# Architect-Level Answer (2 Minutes)

> Reflow occurs when a DOM or style change affects layout, forcing the browser to recalculate element positions and dimensions. Common triggers include adding or removing elements, changing layout-related CSS properties, resizing the window, or reading layout metrics such as `offsetWidth`. Repaint occurs when only visual properties such as colour or background change without affecting geometry. To detect rendering issues in a large application, I use Chrome DevTools Performance profiling, Paint Flashing, Lighthouse, and Core Web Vitals monitoring. To optimise performance, I batch DOM updates, avoid layout thrashing by separating reads from writes, use DocumentFragment for bulk DOM operations, virtualise large lists, and prefer compositor-friendly properties like `transform` and `opacity`. In React applications, Virtual DOM diffing and batched updates help minimise direct DOM mutations and therefore reduce unnecessary reflows and repaints. [3](https://persistentsystems.sharepoint.com/sites/RevenueTrackingSystem_Uat/ResponsiveAssets/JS/jquery-3.3.1.min.js?web=1)[4](https://blog.moretools.net/browser/javascript-differences-between-document-createdocumentfragment-and-document-createelement/)[6](https://persistentsystems.sharepoint.com/sites/EnterpriseAnalytics_Dev/ResponsiveAssets/JS/jquery-4.0.0.min.js?web=1)[8](https://persistentsystems.sharepoint.com/sites/EnterpriseApplications/ResponsiveAssets/JS/jquery-4.0.0.min.js?web=1)

---

### 3

**How does `innerHTML` differ from DOM API manipulation (`createElement`) in terms of performance, security, and maintainability?**

