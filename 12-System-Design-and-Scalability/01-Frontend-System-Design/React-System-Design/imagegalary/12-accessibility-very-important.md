# Accessibility (Very Important)

```js
<img alt={image.title} />
```

Keyboard close:

```js
useEffect(() => {
  function handleKeyDown(e) {
    if (e.key === "Escape") {
      onClose();
    }
  }

  window.addEventListener("keydown", handleKeyDown);

  return () => window.removeEventListener("keydown", handleKeyDown);
}, []);
```

---
