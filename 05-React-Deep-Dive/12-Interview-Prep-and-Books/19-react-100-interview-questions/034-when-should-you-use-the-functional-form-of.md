# Question 34: When should you use the functional form of a React state setter?

### Question 34: When should you use the functional form of a React state setter?

- **Category:** Practical | **Level:** Intermediate
- **Direct Answer:** Always use the functional updater form `setState(prev => next)` whenever the next state depends on the previous state—especially when queuing multiple updates in one event or updating state inside async callbacks/timers.
- **Detailed Explanation:**
- Passing a direct value (`setCount(count + 1)`) reads `count` from the current render's closure, which can become stale if multiple updates happen before a re-render.
- React passes the latest queued state into each updater function sequentially.

- **Example:**

```js
function Counter() {
  const [count, setCount] = useState(0);

  function addThree() {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  }

  return <button onClick={addThree}>{count}</button>; // Reaches 3
}
```

- **Practical Rule:** Whenever new state is a function of old state, default to the updater callback `prev => ...`.

---
