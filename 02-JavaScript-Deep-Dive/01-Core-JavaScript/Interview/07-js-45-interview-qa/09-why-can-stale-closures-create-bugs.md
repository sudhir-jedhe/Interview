# Why can stale closures create bugs?

#### 9. Why can stale closures create bugs?

A stale closure occurs when an inner function captures variables from an earlier render/invocation pass and continues referencing those outdated variable snapshots across subsequent state updates or timer callbacks.

```javascript
function createTimer() {
  let count = 0;

  setInterval(() => {
    // This callback closes over the initial 'count' variable reference
    // In React or state updates, holding onto stale references causes out-of-sync UI bugs.
    console.log('Count:', count);
  }, 1000);

  return () => { count++; };
}

const increment = createTimer();
increment(); // count is now 1, but asynchronous timers might still log initial closed-over values!

```

---

