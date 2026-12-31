# What is Grid layout?

### 6. What is Grid layout?

**CSS Grid** is a native **two-dimensional** layout system capable of handling both rows and columns simultaneously (unlike Flexbox, which is primarily one-dimensional).

* **Defining Grids:** Containers declare tracks using `grid-template-columns` and `grid-template-rows`.
* **Flexible Units (`fr`):** Allocates remaining free space fractionally (e.g., `grid-template-columns: 200px 1fr 2fr`).
* **Auto-responsive layouts:** Eliminates media queries for repetitive grids using:

```css
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));

```

* **Named Template Areas:** Allows layout diagrams directly in CSS using `grid-template-areas`.

---

