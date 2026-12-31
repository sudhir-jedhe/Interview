# CSS

```css
.gallery {
  display: grid;

  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));

  gap: 16px;
}

.image {
  width: 100%;
  height: 250px;

  object-fit: cover;

  cursor: pointer;
}

.overlay {
  position: fixed;
  inset: 0;

  background: rgba(0, 0, 0, 0.9);

  display: flex;
  justify-content: center;
  align-items: center;

  gap: 20px;
}

.lightbox-image {
  max-width: 80vw;
  max-height: 80vh;
}

.close-btn {
  position: absolute;
  top: 20px;
  right: 20px;
}
```

---

