# Question 45: What is a stale closure bug in a React Effect, and how would you fix it?

### Question 45: What is a stale closure bug in a React Effect, and how would you fix it?

- **Category:** Scenario | **Level:** Intermediate
- **Direct Answer:** A stale closure occurs when an Effect or callback captures variables from an older render snapshot and never updates because those reactive variables were omitted from the dependency array.
- **Detailed Explanation:**
- In the example below, `useEffect(..., [])` captures `count === 0` from the initial mount; the interval logs `0` forever even as `count` increments on screen.
- **Fixes:** 1. Add `[count]` to dependencies, 2. Use functional state updaters (`setCount(c => c + 1)`) if only updating state, or 3. Extract non-reactive reads into `useEffectEvent`.

- **Example:**

```js
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      console.log(count); // Stale closure: always logs 0 because [] omits `count`!
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return <button onClick={() => setCount((c) => c + 1)}>{count}</button>;
}
```

- **Common Mistake:** Treating `[]` as a "run on mount" trick rather than an honest declaration that the Effect uses no reactive values.

---
