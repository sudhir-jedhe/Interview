# Example: useMemo

## Problem

```js
function App() {
  const [count, setCount] = useState(0);

  const [text, setText] = useState("");

  const expensiveValue = expensiveCalculation(count);

  return (
    <>
      <input onChange={(e) => setText(e.target.value)} />

      <p>{expensiveValue}</p>
    </>
  );
}
```

Typing:

```text
a
ab
abc
abcd
```

causes:

```text
expensiveCalculation()
```

to run repeatedly.

---

> **Solution:**

```js
const expensiveValue = useMemo(() => {
  return expensiveCalculation(count);
}, [count]);
```

Now:

```text
Text Change
❌ No Recalculation

Count Change
✅ Recalculation
```

---
