# Most Asked Higher-Order Function Interview Questions

### 1. What is a Higher-Order Function?

<details><summary>Show Answer</summary>


A function that accepts another function as an argument or returns a function.


</details>

***

### 2. Difference Between First-Class Function and Higher-Order Function?

#### First-Class Function

Functions can:

```text
Store
Pass
Return
```

like normal values.

```javascript
const fn = () => {};
```

***

#### Higher-Order Function

```javascript
function execute(fn) {
  fn();
}
```

Uses functions as input/output.

***

### 3. Is `map()` a Higher-Order Function?

✅ Yes

```javascript
arr.map(item => item * 2);
```

Because it accepts a callback function.

***

### 4. Is `filter()` a Higher-Order Function?

✅ Yes

```javascript
arr.filter(
  item => item.age > 18
);
```

***

### 5. Is `reduce()` a Higher-Order Function?

✅ Yes

```javascript
arr.reduce(
  (acc, item) =>
    acc + item,
  0
);
```

***

### 6. Give Real React Examples of HOF

```text
React.memo()

Event Handlers

Custom Hooks

Redux Middleware

Array Methods

Authentication Wrappers
```

***

### 7. What is a Higher-Order Component (HOC)?

```jsx
const Enhanced =
  withAuth(Component);
```

A function that:

```text
Accepts Component
Returns New Component
```

***

### 8. Why Are HOFs Important?

They enable:

```text
✅ Code Reuse

✅ Composition

✅ Currying

✅ Closures

✅ Functional Programming

✅ React Optimisations
```

***

### 9. Is `setTimeout()` a Higher-Order Function?

✅ Yes

```javascript
setTimeout(
  () => console.log("Hi"),
  1000
);
```

It accepts a callback.

***

### 10. Implement a Custom map()

```javascript
Array.prototype.customMap =
  function(callback) {

    const result = [];

    for (
      let i = 0;
      i < this.length;
      i++
    ) {

      result.push(
        callback(
          this[i],
          i,
          this
        )
      );
    }

    return result;
  };
```

***

