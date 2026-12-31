# Dynamic Height Rendering

```js
visibleItems.forEach((item, index) => {
  const actualIndex = startIndex + index;

  const div = document.createElement("div");

  div.style.position = "absolute";

  div.style.top = `${offsets[actualIndex]}px`;

  div.style.height = `${itemHeights[actualIndex]}px`;

  container.appendChild(div);
});
```

---

