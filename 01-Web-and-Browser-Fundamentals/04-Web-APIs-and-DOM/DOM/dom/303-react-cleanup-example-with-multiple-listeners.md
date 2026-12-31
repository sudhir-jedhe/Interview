# React Cleanup Example with Multiple Listeners

In complex applications, a component may register:

```text
Window Events
Document Events
Media Queries
Custom Events
Timers
Subscriptions
```

All of them must be cleaned up during unmount.

---

## ❌ Incorrect Implementation

```jsx
useEffect(() => {
  window.addEventListener("resize", onResize);

  document.addEventListener("keydown", onKeyDown);

  window.addEventListener("scroll", onScroll);
}, []);
```

Problem:

```text
Component Unmounts
↓
Listeners Remain
↓
Old Closures Remain
↓
Memory Leak
```

Forgotten event listeners are one of the most common memory leak patterns.

---

## ✅ Proper Cleanup

```jsx
useEffect(() => {
  function onResize() {
    console.log("resize");
  }

  function onKeyDown(e) {
    console.log(e.key);
  }

  function onScroll() {
    console.log("scroll");
  }

  window.addEventListener("resize", onResize);

  document.addEventListener("keydown", onKeyDown);

  window.addEventListener("scroll", onScroll);

  return () => {
    window.removeEventListener("resize", onResize);

    document.removeEventListener("keydown", onKeyDown);

    window.removeEventListener("scroll", onScroll);
  };
}, []);
```

This pattern ensures listeners do not survive after component unmount.

---

## Advanced Example

```jsx
useEffect(() => {
  const controller = new AbortController();

  const timer = setInterval(refreshData, 5000);

  window.addEventListener("resize", onResize);

  fetch("/api/data", {
    signal: controller.signal,
  });

  return () => {
    clearInterval(timer);

    controller.abort();

    window.removeEventListener("resize", onResize);
  };
}, []);
```

This cleans:

```text
Event Listeners
Intervals
API Requests
```

which are all common leak sources.

---

