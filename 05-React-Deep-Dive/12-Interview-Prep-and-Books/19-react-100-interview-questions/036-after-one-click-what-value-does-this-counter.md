# Question 36: After one click, what value does this counter display when updater functions 

### Question 36: After one click, what value does this counter display when updater functions are used?

- **Category:** Code Output | **Level:** Intermediate
- **Direct Answer:** It displays **`3`**, because React threads the return value of each queued updater function (`0 -> 1 -> 2 -> 3`) into the next updater before rendering.
- **Detailed Explanation:**
- Updater functions must remain **pure** (no side effects or mutations), as React invokes them twice in development Strict Mode to surface impurities.

- **Example:**

```js
function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount((c) => c + 1); // 0 => 1
    setCount((c) => c + 1); // 1 => 2
    setCount((c) => c + 1); // 2 => 3
  }

  return <button onClick={handleClick}>{count}</button>; // Displays: 3
}
```

- **Interview Approach:** Explicitly contrast `setCount(count + 1)` (snapshot replacement) with `setCount(c => c + 1)` (queued state transition).

---
