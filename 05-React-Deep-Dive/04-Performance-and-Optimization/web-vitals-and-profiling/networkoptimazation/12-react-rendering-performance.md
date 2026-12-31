# React Rendering Performance

***

## React.memo

```jsx
const Product =
 React.memo(
   ProductCard
 );
```

Avoids unnecessary component renders.

***

## useMemo

```jsx
const filteredProducts =
 useMemo(() => {
   return products.filter(
     filterFn
   );
 }, [products]);
```

Caches expensive calculations.

***

## useCallback

```jsx
const onClick =
 useCallback(() => {
 }, []);
```

Prevents function recreation.

***

## Virtualisation

Bad:

```text
10000 Rows
```

Good:

```jsx
react-window
```

Only visible rows render.

***

