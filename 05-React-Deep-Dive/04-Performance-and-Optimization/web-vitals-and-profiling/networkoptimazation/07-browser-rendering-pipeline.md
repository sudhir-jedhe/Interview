# Browser Rendering Pipeline

```text
HTML
 ↓
DOM

CSS
 ↓
CSSOM

DOM + CSSOM
 ↓
Render Tree

Layout
 ↓
Paint
 ↓
Composite
```

Rendering optimisation focuses on keeping this pipeline efficient. [\[dev.to\]](https://dev.to/tianyaschool/in-depth-understanding-of-front-end-performance-optimization-from-network-to-rendering-kfj), [\[linkedin.com\]](https://www.linkedin.com/pulse/in-depth-understanding-front-end-performance-network-rendering-zeng-sfmvc)

***

# Layout (Reflow)

Occurs when geometry changes.

Example:

```js
element.style.width =
  "300px";
```

Browser recalculates:

```text
Width
Height
Position
```

***

# Paint (Repaint)

Occurs when appearance changes.

```js
element.style.color =
  "red";
```

Browser redraws pixels.

No layout calculation needed.

***

