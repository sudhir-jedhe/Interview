# How to make a site responsive?

### 7. How to make a site responsive?

1. **Fluid Viewport Meta Tag:**

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">

```

1. **Fluid Layout Systems:** Rely on CSS Grid, Flexbox, and fractional/percentage sizing rather than fixed pixel dimensions.
2. **Media Queries (`@media`):** Apply breakpoint-driven layout adjustments following a mobile-first architecture (`min-width`).
3. **Fluid Typography & Spacing:** Use the `clamp()` function (e.g., `font-size: clamp(1rem, 2.5vw, 2.5rem)`) for continuous scaling between screen sizes.
4. **Adaptive Media:** Use `<img>` with `srcset` and `<picture>` elements to serve appropriately sized images per viewport density and dimension.

---

