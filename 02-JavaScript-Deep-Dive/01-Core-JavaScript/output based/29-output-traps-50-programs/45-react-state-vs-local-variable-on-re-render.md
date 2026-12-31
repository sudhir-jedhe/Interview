### 4. React State vs. Local Variable on Re-render (`4.31.29 AM.jpg`)

```jsx
function Couter() {
  const [count, setCount] = useState(0);
  let num = 0;

  useEffect(() => {
    setCount(count + 1);
    num = 2;
  }, []);

  return (
    <div>
      <h1>Counter: {count}</h1>
      <h2>Num : {num}</h2>
    </div>
  );
}

```

* **Explanation:**

1. Initial render mounts with `count = 0` and `num = 0`.
2. `useEffect` runs, calling `setCount(0 + 1)`, triggering a re-render.
3. When `Couter()` re-renders, `let num = 0` is re-initialized to `0`. Because `num` is a plain local variable and not React state (`useState`/`useRef`), changes to it do not persist across renders.

* **Rendered Output:**

```text
Counter: 1
Num : 0

```

---

