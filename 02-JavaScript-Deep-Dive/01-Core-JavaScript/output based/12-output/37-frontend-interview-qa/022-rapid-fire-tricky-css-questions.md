# Rapid-Fire Tricky CSS Questions

### 3. Rapid-Fire Tricky CSS Questions

* **Can an element have both `display: inline` and `width: 200px`?**
Yes, but the `width` rule is ignored.
* **Does `z-index` work on a `static` positioned element?**
No. It requires a positioned element (`relative`, `absolute`, `fixed`, `sticky`) or a flex/grid item.
* **Does `opacity: 0.99` create a stacking context?**
Yes. Any `opacity` less than `1` creates a new stacking context.
* **What is `100vw` vs `100%` on `<body>`?**
`100vw` includes the width of the vertical scrollbar, causing horizontal overflow; `100%` excludes the scrollbar.
* **Does `pointer-events: none` block keyboard navigation?**
No. Users can still focus and activate the element with the `Tab` and `Enter`/`Space` keys.

---

