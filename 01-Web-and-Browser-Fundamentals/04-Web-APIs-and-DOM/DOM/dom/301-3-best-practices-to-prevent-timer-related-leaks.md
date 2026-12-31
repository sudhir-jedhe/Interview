# 3. Best Practices to Prevent Timer-Related Leaks

Timers are dangerous because they keep callbacks and closures alive indefinitely. Uncleared timers are a common source of React and SPA memory leaks.

---

## ✅ Always Store Timer ID

```javascript
const timerId = setInterval(() => {
  refreshData();
}, 1000);
```

---

## ✅ Always Clear Timers

```javascript
clearInterval(timerId);
```

or

```javascript
clearTimeout(timerId);
```

---

## ✅ Cleanup Timers in React

```jsx
useEffect(() => {
  const id = setInterval(() => {
    refresh();
  }, 1000);

  return () => {
    clearInterval(id);
  };
}, []);
```

This is the recommended pattern for avoiding timer-related leaks in React components.

---

## ✅ Stop Timers When Not Visible

```javascript
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    clearInterval(id);
  }
});
```

Useful for:

```text
Dashboards
Charts
Real-time Monitoring
```

---

## ✅ Prefer Recursive setTimeout

Instead of:

```javascript
setInterval(fetchData, 1000);
```

Use:

```javascript
function poll() {
  fetchData();

  timer = setTimeout(poll, 1000);
}
```

Benefits:

```text
Better Control
Avoid Overlapping Calls
Easier Cleanup
```

---

## ✅ Cancel Pending Async Work

Bad:

```javascript
setTimeout(() => {
  setState(data);
}, 5000);
```

Component may already be gone.

Good:

```javascript
const timer =
  setTimeout(...);

clearTimeout(timer);
```

---

## ✅ Clear WebSocket/Subscription Timers

```javascript
socket.close();

clearInterval(heartbeatTimer);
```

Timers tied to subscriptions should always be cleaned up when the subscription ends.

---

