# React Rendering Performance

---

## React.memo

```js
const Product = React.memo(ProductCard);
```

Avoids unnecessary component renders.

---

## useMemo

```js
const filteredProducts = useMemo(() => {
  return products.filter(filterFn);
}, [products]);
```

Caches expensive calculations.

---

## useCallback

```js
const onClick = useCallback(() => {}, []);
```

Prevents function recreation.

---

## Virtualisation

Bad:

```text
10000 Rows
```

Good:

```js
react - window;
```

Only visible rows render.

---
