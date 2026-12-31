# Clearalltimeout

**28. `clearAllTimeout()**`

```javascript
const originalSetTimeout = window.setTimeout;
const timeoutIds = new Set();
window.setTimeout = (fn, delay, ...args) => {
  const id = originalSetTimeout(
    (...a) => {
      timeoutIds.delete(id);
      fn(...a);
    },
    delay,
    ...args,
  );
  timeoutIds.add(id);
  return id;
};
function clearAllTimeout() {
  timeoutIds.forEach((id) => window.clearTimeout(id));
  timeoutIds.clear();
}
```

