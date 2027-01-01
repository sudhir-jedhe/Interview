# Solution 2: Memoize the Object with useMemo (Best for Dynamic Data)

### Solution 2: Memoize the Object with `useMemo` (Best for Dynamic Data)

If the object depends on internal state or props, stabilize its reference using `useMemo`:

```js
function Parent() {
  const [count, setCount] = useState(0);

  // useMemo ensures user object reference remains stable unless dependencies change
  const user = useMemo(() => ({ name: "Priya" }), []);

  return (
    <>
      <Child user={user} />
      <button onClick={() => setCount(count + 1)}>+</button>
    </>
  );
}
```

---
