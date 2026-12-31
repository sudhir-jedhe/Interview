# 5. GPU Compositing Layers

Modern browsers promote certain elements to separate layers.

Example:

```css
transform
opacity
position: fixed
```

These often become compositor layers.

```text
Layer A
Layer B
Layer C
```

The GPU can move or fade these layers without triggering layout or repaint of the whole page. [2](https://dev.to/austinwdigital/understanding-web-rendering-reflows-repaints-and-performance-optimization-32bp)[3](https://dev.to/satyaveer_jaligama/how-browsers-render-webpages-a-deep-dive-into-reflow-paint-and-repaint-m5n)

---

