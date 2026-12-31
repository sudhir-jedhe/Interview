# 2. SVG Editors

## Why Direct Updates Can Be Better

Imagine:

```text
10,000 SVG Shapes
```

being dragged continuously.

Bad flow:

```text
Mouse Move
↓
setState()
↓
Virtual DOM Diff
↓
SVG Update
```

60 times per second.

Better:

```javascript
element.setAttribute("x", newX);
```

Directly updating the SVG node avoids repeated reconciliation work.

---

## Real-World Examples

```text
Figma
Lucidchart
Draw.io
Visio-like Editors
CAD Tools
```

Thousands of objects may move every frame.

For such workloads, direct SVG manipulations are often more efficient than rerendering a large React component tree.

---

