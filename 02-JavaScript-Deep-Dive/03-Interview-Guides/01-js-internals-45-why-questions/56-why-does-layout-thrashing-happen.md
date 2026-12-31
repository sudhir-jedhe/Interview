# Why does layout thrashing happen?

## **11. Why does layout thrashing happen?**

Layout thrashing happens when JavaScript repeatedly alternates between changing layout-related styles and reading layout measurements.

Bad example:

```javascript
elements.forEach((element) => {
  element.style.width = "200px";

  console.log(element.offsetWidth);
});
```

Each measurement may force the browser to calculate layout after a style change.

Better: Batch writes and reads.

```javascript
elements.forEach((element) => {
  element.style.width = "200px";
});

const widths = elements.map((element) => element.offsetWidth);
```

