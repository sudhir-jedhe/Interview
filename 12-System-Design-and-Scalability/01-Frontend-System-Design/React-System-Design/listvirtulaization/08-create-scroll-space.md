# Create Scroll Space

We simulate:

```txt
100,000 rows
```

using:

```js
spacer.style.height = `${TOTAL_ITEMS * ITEM_HEIGHT}px`;
```

This creates:

```txt
Scrollable area
```

without rendering everything.

---

