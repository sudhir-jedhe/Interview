# Differences: static, relative, absolute, and fixed

### 14. Differences: `static`, `relative`, `absolute`, and `fixed`

* **`static` (Default):** Normal document flow. `top`, `right`, `bottom`, `left`, and `z-index` have no effect.
* **`relative`:** Stays in normal flow; visually offset from its own original position via directional properties without affecting surrounding elements. Creates a positioning context for descendants.
* **`absolute`:** Removed completely from document flow. Positioned relative to its closest ancestor with a position other than `static` (or the initial containing block).
* **`fixed`:** Removed from document flow. Positioned relative to the viewport (or an ancestor with a `transform`, `perspective`, or `filter`). Does not move when the page scrolls.

---

