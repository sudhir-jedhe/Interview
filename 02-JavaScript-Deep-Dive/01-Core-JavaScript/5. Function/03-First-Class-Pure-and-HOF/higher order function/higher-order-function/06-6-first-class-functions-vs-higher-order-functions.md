# 6. First-Class Functions vs Higher-Order Functions

## First-Class Function

Functions can be treated like values.

```javascript
const fn = () => {};
```

***

## Higher-Order Function

A function that uses functions as arguments or return values.

```javascript
function execute(fn) {
  fn();
}
```

***

