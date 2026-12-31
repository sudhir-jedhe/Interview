# Step 6: Check Event Listeners

Common leak:

```jsx
useEffect(() => {
  window.addEventListener("resize", handleResize);
}, []);
```

Missing cleanup:

```jsx
return () => {
  window.removeEventListener("resize", handleResize);
};
```

Event listeners are one of the most common reasons components remain in memory after unmount.

---

