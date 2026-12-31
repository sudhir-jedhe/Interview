# Keyboard Support

Another interview favourite.

---

## Close

```txt
Escape
```

---

## Navigate

```txt
← Previous
→ Next
```

---

```jsx
useEffect(() => {
  function handleKeyDown(event) {
    if (event.key === "Escape") {
      onClose();
    }

    if (event.key === "ArrowLeft") {
      previousImage();
    }

    if (event.key === "ArrowRight") {
      nextImage();
    }
  }

  window.addEventListener("keydown", handleKeyDown);

  return () => window.removeEventListener("keydown", handleKeyDown);
}, []);
```

---

