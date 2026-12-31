# 3. Infinite Scroll in Gallery

For large galleries:

```txt
1000+
5000+
10000+
```

Avoid:

```txt
Page 1
Page 2
Page 3
```

Use:

```txt
Infinite Scroll
```

A commonly recommended approach is to use the **Intersection Observer API** to observe a sentinel element and load more content when it becomes visible. This pattern is highlighted in both enterprise discussions and modern React examples. [\[I have pub...aries. In \| Viva Engage\]](https://engage.cloud.microsoft/main/threads/eyJfdHlwZSI6IlRocmVhZCIsImlkIjoiMjI5NzkxMDk5ODQ1MDE3NiJ9), [\[dev.to\]](https://dev.to/matan3sh/infinite-scroll-in-react-with-intersection-observer-3932)

---

## State

```jsx
const [images, setImages] = useState([]);

const [page, setPage] = useState(1);

const [hasMore, setHasMore] = useState(true);
```

---

## Load Images

```jsx
async function fetchImages() {
  const response = await fetch(
    `https://picsum.photos/v2/list?page=${page}&limit=20`,
  );

  const data = await response.json();

  if (!data.length) {
    setHasMore(false);
    return;
  }

  setImages((prev) => [...prev, ...data]);

  setPage((prev) => prev + 1);
}
```

---

## Sentinel Ref

```jsx
const loaderRef = useRef(null);
```

---

## Intersection Observer

```jsx
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      const target = entries[0];

      if (target.isIntersecting && hasMore) {
        fetchImages();
      }
    },
    {
      threshold: 0.5,
    },
  );

  if (loaderRef.current) {
    observer.observe(loaderRef.current);
  }

  return () => observer.disconnect();
}, [page, hasMore]);
```

---

## Render

```jsx
<div className="gallery">

  {images.map(image => (
    {image.download_url}
  ))}

  <div
    ref={loaderRef}
  >
    Loading...
  </div>

</div>
```

---

