# Implement clearAllTimeout() functionality

## **35. Implement clearAllTimeout() functionality**

```javascript
const timerIds = new Set();

function mySetTimeout(callback, delay) {
  const id = setTimeout(() => {
    timerIds.delete(id);
    callback();
  }, delay);

  timerIds.add(id);

  return id;
}

function myClearTimeout(id) {
  clearTimeout(id);
  timerIds.delete(id);
}

function clearAllTimeout() {
  for (const id of timerIds) {
    clearTimeout(id);
  }

  timerIds.clear();
}

mySetTimeout(() => console.log("A"), 1000);
mySetTimeout(() => console.log("B"), 2000);
mySetTimeout(() => console.log("C"), 3000);

clearAllTimeout();
```

**Important:** Only timers registered through `mySetTimeout()` are managed.

