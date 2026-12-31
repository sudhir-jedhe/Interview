# Basic Image Gallery

## Data

```js
const images = [
  {
    id: 1,
    title: "Nature",
    url: "https://picsum.photos/id/10/600/400",
  },
  {
    id: 2,
    title: "Mountain",
    url: "https://picsum.photos/id/20/600/400",
  },
  {
    id: 3,
    title: "Ocean",
    url: "https://picsum.photos/id/30/600/400",
  },
];
```

---

# Image Card

```jsx
function ImageCard({
  image,
  onClick
}) {
  return (
    {image.url} =>
        onClick(image)
      }
      className="image"
    />
  );
}
```

---

