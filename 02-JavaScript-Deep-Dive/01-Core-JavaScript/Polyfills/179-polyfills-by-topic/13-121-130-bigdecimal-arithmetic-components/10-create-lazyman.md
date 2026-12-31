# Create Lazyman

**130. Create `LazyMan()**`

```javascript
function LazyMan(name, logFn = console.log) {
  const tasks = [
    () => {
      logFn(`Hi, I'm ${name}.`);
      next();
    },
  ];
  const next = () => {
    const task = tasks.shift();
    if (task) task();
  };
  const obj = {
    eat(food) {
      tasks.push(() => {
        logFn(`Eat ${food}.`);
        next();
      });
      return obj;
    },
    sleep(s) {
      tasks.push(() =>
        setTimeout(() => {
          logFn(`Wake up after ${s} second${s > 1 ? "s" : ""}.`);
          next();
        }, s * 1000),
      );
      return obj;
    },
    sleepFirst(s) {
      tasks.unshift(() =>
        setTimeout(() => {
          logFn(`Wake up after ${s} second${s > 1 ? "s" : ""}.`);
          next();
        }, s * 1000),
      );
      return obj;
    },
  };
  setTimeout(next, 0);
  return obj;
}
```

---

