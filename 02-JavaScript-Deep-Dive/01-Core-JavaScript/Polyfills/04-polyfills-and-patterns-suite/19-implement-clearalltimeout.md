# Implement clearAllTimeout()

### 19. **Implement `clearAllTimeout()`**

In JavaScript, `clearTimeout` is used to clear a timeout. We can implement `clearAllTimeout` to clear all active timeouts.

```javascript
let timers = [];

function setTimeoutWithTracking(fn, delay) {
  const id = setTimeout(fn, delay);
  timers.push(id);
  return id;
}

function clearAllTimeout() {
  timers.forEach(id => clearTimeout(id));
  timers = [];
}

setTimeoutWithTracking(() => console.log('Hello'), 1000);
setTimeoutWithTracking(() => console.log('World'), 2000);
clearAllTimeout(); // Clears both timeouts
```

---

