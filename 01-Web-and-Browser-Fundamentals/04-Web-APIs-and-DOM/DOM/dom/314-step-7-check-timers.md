# Step 7: Check Timers

Search for:

```javascript
setInterval;
setTimeout;
requestAnimationFrame;
```

Typical leak:

```javascript
setInterval(() => {
  fetchData();
}, 1000);
```

without:

```javascript
clearInterval(id);
```

Uncleared timers keep callbacks, closures, and referenced data alive indefinitely.

---

