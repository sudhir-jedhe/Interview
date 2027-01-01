# Question 12: Why does React state behave like a snapshot, and what does this handler log?

### Question 12: Why does React state behave like a snapshot, and what does this handler log?

- **Category:** Code Output | **Level:** Beginner
- **Direct Answer:** It logs `0`, because each render captures its own immutable snapshot of state; `setCount(count + 1)` schedules a future render where `count` will be `1`, without altering `count` inside the active event handler.
- **Detailed Explanation:**
- During the render where `count` is `0`, `handleClick` closes over `count === 0`.
- Even if you call `setCount(count + 1)` multiple times in that handler, `count` remains `0` until React executes the next render.

- **Example:**

```js
function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
    console.log(count); // Logs: 0
  }

  return <button onClick={handleClick}>{count}</button>;
}
```

- **Common Trap:** Never describe `useState` setters as synchronous variable assignments; reason in terms of per-render snapshots and queued state transitions.

---
