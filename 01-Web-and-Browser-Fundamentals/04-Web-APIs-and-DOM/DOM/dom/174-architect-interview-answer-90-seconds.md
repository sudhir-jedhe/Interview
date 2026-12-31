# Architect Interview Answer (90 Seconds)

> React's Virtual DOM is an in-memory JavaScript representation of the UI. When state changes, React creates a new Virtual DOM tree and compares it with the previous tree through reconciliation. The diffing algorithm uses heuristics such as element type comparison and keys to identify the minimal set of changes required. Modern React uses Fiber as its reconciliation engine. Fiber breaks rendering work into smaller units, assigns priorities, and allows rendering to be paused, resumed, or aborted, keeping the UI responsive. The Virtual DOM improves performance primarily by reducing expensive real DOM mutations, batching updates, and updating only the changed portions of the interface. Fiber further enhances performance by enabling incremental rendering and prioritised scheduling of updates, especially in large enterprise applications.

---

### 11

**When can direct DOM manipulation outperform Virtual DOM? Give real-world examples.**

**Expected Discussion**

- Canvas
- SVG editors
- Charts
- Animations

