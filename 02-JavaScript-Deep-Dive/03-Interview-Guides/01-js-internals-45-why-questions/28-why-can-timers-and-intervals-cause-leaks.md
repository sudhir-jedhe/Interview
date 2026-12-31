# Why can timers and intervals cause leaks?

## **28. Why can timers and intervals cause leaks?**

Timer callbacks can retain references to variables and objects.

```javascript
const largeData = new Array(1000000).fill("data");

const timer = setInterval(() => {
  console.log(largeData.length);
}, 1000);
```

The callback references `largeData`, keeping it reachable while the timer remains active.

Cleanup:

```javascript
clearInterval(timer);
```

In React, always clean up timers inside effect cleanup functions.

