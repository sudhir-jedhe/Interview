# **7. Common mistakes in memoization**

## **Mistake 1: Checking cached values using truthiness**

Incorrect:

```javascript
if (cache[key]) {
  return cache[key];
}
```

This fails for cached values such as `0`, `false`, and `undefined`.

Correct:

```javascript
if (cache.has(key)) {
  return cache.get(key);
}
```

## **Mistake 2: Missing dependencies in useMemo**

Incorrect:

```javascript
const total = useMemo(() => {
  return price * quantity;
}, [price]);
```

If `quantity` changes, the calculation may return a stale value.

Correct:

```javascript
const total = useMemo(() => {
  return price * quantity;
}, [price, quantity]);
```

## **Mistake 3: Using useCallback without a reason**

Incorrect assumption:

```plaintext
Every function must use useCallback.
```

This is not true. Function memoization has its own overhead and adds dependency-management complexity.

Use it when stable identity provides a measurable benefit.

## **Mistake 4: Mutating objects or arrays**

Incorrect:

```javascript
products.sort((a, b) => a.price - b.price);
```

`sort()` mutates the original array. This can cause problems when that array is shared or used as a React dependency.

Better:

```javascript
const sortedProducts = [...products].sort(
  (a, b) => a.price - b.price
);
```

Or use `toSorted()` in environments that support it.

## **Mistake 5: Treating memoization as a correctness mechanism**

React may discard a `useMemo` or `useCallback` cache in certain situations. These hooks are performance optimizations, not guarantees for preserving application state.

Never depend on them to make application logic correct.

