# Why AG Grid Still Uses Virtualization

AG Grid already benefits from React rendering when used with React.

But a grid may contain:

```text
50,000 rows
200 columns
```

Potentially:

```text
10 million cells
```

Rendering everything:

```text
Memory Explosion
Slow Scroll
Huge Layout Cost
```

Virtualization ensures only the viewport area is rendered.

---

