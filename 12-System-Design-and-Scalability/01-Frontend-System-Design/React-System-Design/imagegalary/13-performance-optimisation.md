# Performance Optimisation

### Use React.memo

```js
const ImageCard =
  React.memo(
    function ImageCard() {
      ...
    }
  );
```

### Virtualization

For thousands of images:

```txt
react-window
react-virtualized
```

Render only visible items.

---
