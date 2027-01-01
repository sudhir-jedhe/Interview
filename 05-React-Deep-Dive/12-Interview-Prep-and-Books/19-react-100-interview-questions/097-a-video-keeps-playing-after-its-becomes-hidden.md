# Question 97: A video keeps playing after its  becomes hidden. Why can that happen?

### Question 97: A video keeps playing after its `<Activity>` becomes hidden. Why can that happen?

- **Category:** Scenario | **Level:** Advanced
- **Direct Answer:** Because `<Activity mode="hidden">` preserves the underlying DOM elements (`display: none` style) rather than unmounting them from the DOM—so native HTML media elements like `<video>`, `<audio>`, or `<iframe>` continue playing unless paused explicitly inside an Effect cleanup.
- **Detailed Explanation:**
- When `mode` switches to `"hidden"`, React runs all `useEffect` cleanup functions inside that subtree, making Effect cleanup the exact place to pause media playback.

- **Example:**

```js
function VideoPlayer({ src }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    return () => video?.pause(); // Runs automatically when <Activity> hides!
  }, []);

  return <video ref={videoRef} src={src} controls />;
}
```

- **Cleanup Requirement:** Always put imperative DOM media teardown (`.pause()`, closing audio contexts) inside `useEffect` cleanup so `<Activity>` hides cleanly.

---
