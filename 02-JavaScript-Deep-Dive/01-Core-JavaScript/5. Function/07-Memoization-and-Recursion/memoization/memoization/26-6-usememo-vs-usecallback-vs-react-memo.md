# **6. useMemo vs useCallback vs React.memo**

| Feature      | useMemo                       | useCallback                | React.memo                        |
| ------------ | ----------------------------- | -------------------------- | --------------------------------- |
| Purpose      | Cache a value                 | Cache a function reference | Skip some component renders       |
| Used with    | Hook                          | Hook                       | Component                         |
| Returns      | Computed value                | Function                   | Memoized component                |
| Main benefit | Avoid expensive recalculation | Preserve function identity | Avoid unnecessary child rendering |

An easy way to remember:

```javascript
// Value
const total = useMemo(
  () => calculateTotal(products),
  [products]
);

// Function
const handleClick = useCallback(
  () => saveData(id),
  [id]
);

// Component
const ProductCard = React.memo(
  function ProductCard({ product }) {
    return <div>{product.name}</div>;
  }
);
```

### **Bonus: Relationship between useMemo and useCallback**

Conceptually:

```javascript
useCallback(fn, dependencies);
```

is similar to:

```javascript
useMemo(() => fn, dependencies);
```

Both preserve a reference based on dependencies.

