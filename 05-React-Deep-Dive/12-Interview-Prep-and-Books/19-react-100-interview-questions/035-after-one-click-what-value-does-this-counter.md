# Question 35: After one click, what value does this counter display?

### Question 35: After one click, what value does this counter display?

- **Category:** Code Output | **Level:** Intermediate
- **Direct Answer:** It displays **`1`**, because all three `setCount(count + 1)` calls read `count === 0` from the same render snapshot and each queues replacing state with `0 + 1`.
- **Detailed Explanation:**
- Calling `setCount` does not mutate `count` during `handleClick`; all three calls evaluate `0 + 1` and overwrite the pending state with `1`.

- **Example:**

```js
function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1); // queues 0 + 1 = 1
    setCount(count + 1); // queues 0 + 1 = 1
    setCount(count + 1); // queues 0 + 1 = 1
  }

  return <button onClick={handleClick}>{count}</button>; // Displays: 1
}
```

- **Common Trap:** Never assume three `setState` calls automatically increment a counter three times—it depends on whether you pass a value or an updater function.

---
