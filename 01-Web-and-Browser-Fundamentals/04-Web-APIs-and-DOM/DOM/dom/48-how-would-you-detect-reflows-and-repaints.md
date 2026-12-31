# How Would You Detect Reflows and Repaints?

## 1. Chrome DevTools Performance Tab

Record:

```text
Performance
  ↓
Record
  ↓
User Interaction
```

Look for:

```text
Layout
Recalculate Style
Paint
Composite Layers
```

Large spikes indicate rendering bottlenecks.

---

## 2. Rendering Tab

Enable:

```text
Paint Flashing
Layer Borders
FPS Meter
```

This visually highlights repaint areas.

---

## 3. Lighthouse

Use:

```text
Chrome Lighthouse
```

to identify:

- Main thread blocking
- Excessive rendering work
- Layout shifts

---

## 4. Web Vitals Monitoring

Monitor:

```text
CLS
LCP
INP
```

Excessive reflows frequently contribute to poor user experience metrics. [1](https://persistentsystems.sharepoint.com/sites/DevPi/ResponsiveAssets/js/jquery.dataTables.min.js?web=1)

---

