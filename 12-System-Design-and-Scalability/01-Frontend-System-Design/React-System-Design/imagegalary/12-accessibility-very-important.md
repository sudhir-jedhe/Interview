# Accessibility (Very Important)

```jsx
<img alt={image.title} />
```

Keyboard close:

```jsx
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

