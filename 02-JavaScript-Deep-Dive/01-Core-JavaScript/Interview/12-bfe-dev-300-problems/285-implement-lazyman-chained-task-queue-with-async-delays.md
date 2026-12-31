# Implement LazyMan (Chained Task Queue with Async Delays)

### 285. Implement `LazyMan` (Chained Task Queue with Async Delays)

Schedules synchronous greetings, queued actions, and immediate/delayed execution timers.

```javascript
function LazyMan(name, logFn = console.log) {
  const tasks = [];

  const run = () => {
    if (tasks.length === 0) return;
    const task = tasks.shift();
    task();
  };

  // Enqueue initial greeting
  tasks.push(() => {
    logFn(`Hi, I'm ${name}.`);
    run();
  });

  const man = {
    eat(food) {
      tasks.push(() => {
        logFn(`Eat ${food}.`);
        run();
      });
      return man;
    },
    sleep(seconds) {
      tasks.push(() => {
        setTimeout(() => {
          logFn(`Wake up after ${seconds} second${seconds > 1 ? 's' : ''}.`);
          run();
        }, seconds * 1000);
      });
      return man;
    },
    sleepFirst(seconds) {
      tasks.unshift(() => {
        setTimeout(() => {
          logFn(`Wake up after ${seconds} second${seconds > 1 ? 's' : ''}.`);
          run();
        }, seconds * 1000);
      });
      return man;
    }
  };

  // Kick off asynchronous task loop on the next microtask/tick
  queueMicrotask(run);

  return man;
}

```

---

