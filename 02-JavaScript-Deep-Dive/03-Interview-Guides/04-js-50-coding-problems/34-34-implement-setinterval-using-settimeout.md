# Implement setInterval using setTimeout

## **34. Implement setInterval using setTimeout**

```javascript
function mySetInterval(callback, delay) {
  let active = true;
  let timerId;

  function execute() {
    if (!active) return;

    callback();

    if (active) {
      timerId = setTimeout(execute, delay);
    }
  }

  timerId = setTimeout(execute, delay);

  return {
    clear() {
      active = false;
      clearTimeout(timerId);
    },
  };
}

const timer = mySetInterval(() => {
  console.log("Hello");
}, 1000);

// Stop
timer.clear();
```

**Why recursive setTimeout?**

It schedules the next callback after the previous callback finishes, which is useful when callback duration varies.

