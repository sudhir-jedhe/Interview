# Lightbox Modal

```jsx
function Lightbox({ image, onClose }) {
  if (!image) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal">
        {image.url}
        <h3>{image.title}</h3>
      </div>
    </div>
  );
}
```

---

