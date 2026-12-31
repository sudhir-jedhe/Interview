# Architect-Level Answer (2 Minutes)

> Rendering 50,000 rows directly is not scalable because it creates excessive DOM nodes, memory pressure, layout calculations, and repaint costs. My solution would combine server-side pagination, row and column virtualization, windowing, and lazy data loading. The grid should render only the rows and columns visible in the viewport plus a small overscan buffer. Additional data should be fetched incrementally using infinite scrolling triggered by an `IntersectionObserver` rather than scroll listeners. For React, I would use `react-window`, `react-virtualized`, or AG Grid's DOM virtualization and server-side row model. This reduces DOM size from tens of thousands of nodes to only a few dozen visible rows, providing smooth scrolling, low memory usage, and enterprise-scale performance. [1](https://www.ag-grid.com/angular-data-grid/dom-virtualisation/)[3](https://mui.com/x/react-data-grid/virtualization/)[2](https://ej2.syncfusion.com/angular/documentation/grid/scrolling/virtual-scrolling)[4](https://persistentsystems.sharepoint.com/sites/MyLifeAtPersistent731/Shared%20Documents/General/Shivani_Pote_Resume.pdf?web=1)

---

### 5

**How would you measure DOM performance in production without affecting user experience?**

**Expected Discussion**

- Performance API
- Long Tasks API
- Web Vitals
- Lighthouse

