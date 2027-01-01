# Fix 3: Use CSS Container Queries Instead of JavaScript

#### Fix 3: Use CSS Container Queries Instead of JavaScript

Most dynamic layout adjustments based on parent/element width can now be handled natively in CSS without any JavaScript hooks or DOM measurements.

```css
/* Container definition */
.card-container {
  container-type: inline-size;
}

/* Children adapt automatically without JS execution or reflow thrashing */
@container (min-width: 400px) {
  .card-body {
    display: grid;
    grid-template-columns: 1fr 2fr;
  }
}

```

---

