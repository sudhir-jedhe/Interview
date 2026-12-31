# Infinite Scroll Example

Using Intersection Observer:

```jsx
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

