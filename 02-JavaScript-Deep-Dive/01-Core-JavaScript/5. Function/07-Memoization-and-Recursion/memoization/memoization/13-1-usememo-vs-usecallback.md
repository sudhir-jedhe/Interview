# 1. useMemo vs useCallback

Many candidates confuse these.

## useMemo

Memoizes a **value**.

```jsx
const value = useMemo(
  () => expensiveCalculation(data),
  [data]
);
```

Returns:

```text
Cached Result
```

***

## useCallback

Memoizes a **function**.

```jsx
const handleClick =
  useCallback(() => {

    console.log("Clicked");

  }, []);
```

Returns:

```text
Cached Function Reference
```

***

