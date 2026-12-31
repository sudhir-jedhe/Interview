# 3. Browser DevTools

## Detecting Layout Issues

### Chrome DevTools

```text
Performance Tab
```

Steps:

```text
1. Open DevTools
2. Performance
3. Record
4. Interact with App
5. Stop Recording
```

Look for:

```text
Layout
Recalculate Style
Paint
Composite Layers
```

Large spikes indicate performance bottlenecks. [3](https://www.debugbear.com/blog/forced-reflows)[2](https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing)

---

## What You Want to See

Good:

```text
JS
Layout
Paint
```

small and infrequent.

Bad:

```text
JS
Layout
Layout
Layout
Layout
Paint
```

Many repeated layouts indicate thrashing.

---

## Rendering Tools

Enable:

```text
Paint Flashing
FPS Meter
Layer Borders
```

These help visualize rendering work.

---

