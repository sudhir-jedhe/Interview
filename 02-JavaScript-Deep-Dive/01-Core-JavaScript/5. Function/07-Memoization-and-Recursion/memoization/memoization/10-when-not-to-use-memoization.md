# When NOT to Use Memoization?

Don't use it everywhere.

Bad:

```jsx
const value =
  useMemo(
    () => count + 1,
    [count]
  );
```

Reason:

```text
Calculation is cheap
useMemo overhead > benefit
```

***

