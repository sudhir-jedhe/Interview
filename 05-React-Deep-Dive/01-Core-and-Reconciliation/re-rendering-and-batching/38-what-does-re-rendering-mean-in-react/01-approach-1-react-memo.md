# Approach 1: React.memo

### **Approach 1: React.memo**

`React.memo` can skip rendering a child when its props are unchanged according to shallow comparison using `Object.is` for each prop.

```js
const Child = React.memo(function Child({ name }) {
  console.log("Child rendered");

  return <h2>Hello {name}</h2>;
});

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>

      <Child name="React" />
    </>
  );
}
```

Now when `count` changes, `Parent` renders again, but `Child` can skip rendering because its `name` prop hasn't changed.
