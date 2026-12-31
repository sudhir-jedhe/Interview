# React Example 3: Logging Wrapper

```jsx
function withLogger(fn) {

  return (...args) => {

    console.log(
      "Arguments:",
      args
    );

    return fn(...args);
  };
}

function add(a, b) {
  return a + b;
}

const loggedAdd =
  withLogger(add);

console.log(
  loggedAdd(10, 20)
);
```

Output:

```text
Arguments: [10,20]
30
```

***

