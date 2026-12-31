# Fibonacci Interview Question

Without memoization:

```javascript
function fib(n) {

  if (n <= 1)
    return n;

  return (
    fib(n - 1) +
    fib(n - 2)
  );
}
```

Complexity:

```text
O(2^n)
```

***

## Memoized Fibonacci

```javascript
function memoFib() {

  const cache = {};

  return function fib(n) {

    if (n in cache) {
      return cache[n];
    }

    if (n <= 1)
      return n;

    cache[n] =
      fib(n - 1) +
      fib(n - 2);

    return cache[n];
  };
}

const fib =
  memoFib();

console.log(
  fib(40)
);
```

Complexity:

```text
O(n)
```

***

