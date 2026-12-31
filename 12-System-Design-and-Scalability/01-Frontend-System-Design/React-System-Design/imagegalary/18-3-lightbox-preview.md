# 3. Lightbox Preview

Another favourite interview topic.

---

## What is a Lightbox?

When user clicks image:

```txt
Thumbnail
      ↓
Large Fullscreen Preview
```

Example:

```txt
Gallery
 ┌─────┐
 │ Img │
 └─────┘
      ↓ Click

Fullscreen Preview
```

---

# State

```jsx
const [selectedImage, setSelectedImage] = useState(null);
```

Initially:

```txt
selectedImage = null
```

---

# Click Thumbnail

```jsx
{image.url} =>
    setSelectedImage(image)
  }
/>
```

---

