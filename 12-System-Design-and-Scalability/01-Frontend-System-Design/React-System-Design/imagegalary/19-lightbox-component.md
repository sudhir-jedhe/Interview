# Lightbox Component

```jsx
function Lightbox({ image, onClose }) {
  if (!image) {
    return null;
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="lightbox">
        {image.url}

        <h3>{image.title}</h3>
      </div>
    </div>
  );
}
```

---

# Add To App

```jsx
<Lightbox image={selectedImage} onClose={() => setSelectedImage(null)} />
```

---

