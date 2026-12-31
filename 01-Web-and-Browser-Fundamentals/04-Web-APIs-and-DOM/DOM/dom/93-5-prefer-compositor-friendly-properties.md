# 5. Prefer Compositor-Friendly Properties

Avoid:

```css
width
height
top
left
```

Prefer:

```css
transform
opacity
```

These often avoid layout work and can be handled more efficiently by the browser compositor. [3](https://unpacked.danielhowells.com/performance/performance-observer)

---

