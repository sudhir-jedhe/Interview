# React `useMemo`

## Without useMemo

```jsx
function App() {

  const [count,
         setCount] =
    useState(0);

  const [text,
         setText] =
    useState("");

  const expensiveValue =
    expensiveFunction(
      count
    );

  return (
    <>
      <input
        onChange={
          e =>
            setText(
              e.target.value
            )
        }
      />

      <p>
        {expensiveValue}
      </p>
    </>
  );
}
```

Problem:

```text
Typing in input
↓
expensiveFunction runs again
```

***

## With useMemo

```jsx
const expensiveValue =
  useMemo(() => {

    return expensiveFunction(
      count
    );

  }, [count]);
```

Now:

```text
Input changes
❌ No recalculation

Count changes
✅ Recalculate
```

***

