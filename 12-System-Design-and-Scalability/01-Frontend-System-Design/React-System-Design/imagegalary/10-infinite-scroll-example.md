# Infinite Scroll Example

Using Intersection Observer:

```js
useEffect(() => {
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      loadMoreImages();
    }
  });

  observer.observe(loaderRef.current);

  return () => observer.disconnect();
}, []);
```

---
