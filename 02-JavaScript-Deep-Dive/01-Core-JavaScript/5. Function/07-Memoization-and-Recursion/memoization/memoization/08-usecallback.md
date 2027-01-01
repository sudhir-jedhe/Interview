# useCallback

Memoizes functions.

### Without useCallback

```js
function Parent() {
  const handleClick = () => {};

  return <Child onClick={handleClick} />;
}
```

Every render:

```text
New Function Created
```

---

### With useCallback

```js
const handleClick = useCallback(() => {}, []);
```

Same function reference:

```text
Improves React.memo effectiveness
```

---
