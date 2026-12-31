# How These Concepts Work Together

### Poor Performance

```text
DOM Update
↓
Read offsetWidth
↓
Forced Layout

DOM Update
↓
Read offsetHeight
↓
Forced Layout
```

Result:

```text
Layout Thrashing
↓
Dropped Frames
↓
Poor UX
```

---

### Optimized Version

```text
Read Once
↓
requestAnimationFrame
↓
Batch Writes
↓
CSS Containment
↓
Scoped Layout
↓
Paint
```

Result:

✅ Smooth 60 FPS

✅ Lower CPU

✅ Reduced Reflows

✅ Better INP & Core Web Vitals

---

