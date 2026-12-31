# Write a function for infinite currying

## **14. Write a function for infinite currying**

**Problem:** Keep accepting arguments until the caller signals completion.

```javascript
function add(a) {
  let total = a;

  function inner(b) {
    if (b === undefined) {
      return total;
    }

    total += b;

    return inner;
  }

  return inner;
}

console.log(add(1)(2)(3)(4)());
// 10
```

Alternative with `valueOf`:

```javascript
function sum(a) {
  let total = a;

  function inner(b) {
    total += b;
    return inner;
  }

  inner.valueOf = () => total;

  return inner;
}

console.log(+sum(1)(2)(3));
// 6
```

**Interview point:** The first approach uses an explicit terminating call. The second uses JavaScript primitive coercion.

