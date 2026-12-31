# React Example

```jsx
function Counter() {

  const [
    count,
    setCount
  ] = useState(0);

  return (
    <button
      onClick={() =>
        setCount(
          count + 1
        )
      }
    >
      {count}
    </button>
  );
}
```

Flow:

```text
Click
   ↓
State Change
   ↓
Virtual DOM Updated
   ↓
Diffing
   ↓
Real DOM Updated
```

***

