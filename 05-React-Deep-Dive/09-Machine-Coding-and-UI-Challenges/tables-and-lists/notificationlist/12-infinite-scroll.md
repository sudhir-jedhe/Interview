# Infinite Scroll

```tsx
useEffect(() => {
  const loadMore =
    async () => {
      const nextPage =
        await fetchNotifications(
          page
        );

      setNotifications(
        prev => [
          ...prev,
          ...nextPage,
        ]
      );
    };

  window.addEventListener(
    "scroll",
    loadMore
  );

  return () =>
    window.removeEventListener(
      "scroll",
      loadMore
    );
}, []);
```

For high-volume notification feeds, infinite scrolling may still render a large number of elements. Virtualisation can limit rendering to visible items and improve performance. [\[blog.logrocket.com\]](https://blog.logrocket.com/rendering-large-lists-react-virtualized/), [\[medium.com\]](https://medium.com/@syketweb/building-a-smooth-virtualized-list-in-react-0864120fb598)

***

