# Step 6: Check Event Listeners

Common leak:

```js
useEffect(() => {
  window.addEventListener("resize", handleResize);
}, []);
```

Missing cleanup:

```js
return () => {
  window.removeEventListener("resize", handleResize);
};
```

Event listeners are one of the most common reasons components remain in memory after unmount.

---
