# Why can timers and intervals cause leaks?

#### 28. Why can timers and intervals cause leaks?

Timer functions (`setInterval`, `setTimeout`) keep their callback closures alive until cleared.

If the callback closes over variables or DOM nodes, those objects remain trapped in memory for the duration of the timer—even if the component hosting the timer has unmounted from the user interface.

```javascript
function startLeak() {
  const bigData = new Array(1000000).fill('Leak');

  setInterval(() => {
    // Retains 'bigData' in memory indefinitely because the timer is never cleared
    console.log('Timer running...', bigData.length);
  }, 1000);
}

```

---

