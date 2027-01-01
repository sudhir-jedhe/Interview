# Solution 1: Move the Static Object Outside the Component (Best for Constant Data)

### Solution 1: Move the Static Object Outside the Component (Best for Constant Data)

If the object is static and does not rely on component props/state, define it outside the render function so it shares a single memory reference:

```js
// Object reference is initialized once and stays identical across all renders
const USER_DATA = { name: "Priya" };

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Child user={USER_DATA} />
      <button onClick={() => setCount(count + 1)}>+</button>
    </>
  );
}
```

---
