# Image Upload Example

```jsx
function uploadImage(event) {
  const file = event.target.files[0];

  const imageUrl = URL.createObjectURL(file);

  setImages((prev) => [
    ...prev,
    {
      id: Date.now(),
      url: imageUrl,
      title: file.name,
    },
  ]);
}
```

```jsx
<input type="file" accept="image/*" onChange={uploadImage} />
```

---

