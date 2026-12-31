# 12. Import on Visibility

Load code when a component is visible.

Using IntersectionObserver:

```jsx
const observer = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) {
    import("./VideoPlayer.js");
  }
});

observer.observe(ref.current);
```

Used for:

✅ Videos

✅ Charts

✅ Maps

✅ Rare widgets

---

