# Selecting SVG vs. Canvas for your site

### 12. Selecting SVG vs. Canvas for your site

* **Choose SVG when:**
* You need **resolution-independent vector graphics** that look crisp on Retina displays (logos, UI icons, illustrations).
* You need **DOM integration, accessibility, and CSS styling** (e.g., hover color transitions on shapes, binding individual `click` handlers to specific regions or paths).
* The graphic has a low-to-medium object count (<1,000 nodes).

* **Choose `<canvas>` (2D / WebGL) when:**
* You are building **high-performance, high-frame-rate graphics** (60/120 FPS games, physics engines, data simulations with $10^4+$ moving particles).
* You require direct **pixel manipulation** (image filters, video processing, heatmaps).
* DOM overhead would cause memory bottlenecks.

---

