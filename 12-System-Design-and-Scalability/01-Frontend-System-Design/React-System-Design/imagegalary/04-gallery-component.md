# Gallery Component

```js
function Gallery({ images, onImageClick }) {
  return (
    <div className="gallery">
      {images.map((image) => (
        <ImageCard key={image.id} image={image} onClick={onImageClick} />
      ))}
    </div>
  );
}
```

---
