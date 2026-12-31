# CSS

```css
.overlay {
  position: fixed;
  inset: 0;

  background: rgba(0, 0, 0, 0.8);

  display: flex;
  justify-content: center;
  align-items: center;
}

.lightbox img {
  max-width: 80vw;
  max-height: 80vh;
}
```

---

# Lightbox Flow

```txt
Click Image
      │
      ▼
Update selectedImage
      │
      ▼
Render Modal Overlay
      │
      ▼
Show Large Preview
```

---

