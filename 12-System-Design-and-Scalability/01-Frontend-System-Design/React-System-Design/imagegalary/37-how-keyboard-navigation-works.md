# How Keyboard Navigation Works

The lightbox listens for keyboard events:

```txt
Escape     → Close

ArrowLeft  → Previous Image

ArrowRight → Next Image
```

Example:

```txt
Image 1
Image 2
Image 3
```

Current:

```txt
Image 2
```

Press:

```txt
ArrowRight
```

Result:

```txt
Image 3
```

The implementation uses:

```jsx
window.addEventListener("keydown", handleKeyDown);
```

and updates:

```jsx
setCurrentIndex(...)
```

---

