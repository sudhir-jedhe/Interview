# useCallback

Memoizes functions.

### Without useCallback

```jsx
function Parent() {

  const handleClick =
    () => {};

  return (
    <Child
      onClick={
        handleClick
      }
    />
  );
}
```

Every render:

```text
New Function Created
```

***

### With useCallback

```jsx
const handleClick =
  useCallback(() => {

  }, []);
```

Same function reference:

```text
Improves React.memo effectiveness
```

***

