# Method 2: Flexbox Alternative

### Method 2: Flexbox Alternative

If you need Flexbox to control how trailing items behave:

```css
.card-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding: 1rem;
}

/* Mobile: 1 per row (100%) */
.card {
  flex: 1 1 100%;
}

/* Tablet: 2 per row (accounting for gap) */
@media (min-width: 640px) {
  .card {
    flex: 1 1 calc(50% - (1.5rem / 2));
  }
}

/* Desktop: 3 per row (accounting for gap) */
@media (min-width: 1024px) {
  .card {
    flex: 0 1 calc(33.333% - (1.5rem * 2 / 3));
  }
}

```

---

