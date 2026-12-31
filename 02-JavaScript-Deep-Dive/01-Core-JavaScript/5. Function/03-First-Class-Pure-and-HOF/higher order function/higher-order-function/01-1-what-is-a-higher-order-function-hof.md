# 1. What is a Higher-Order Function (HOF)?

A **Higher-Order Function** is a function that:

```text
✅ Takes one or more functions as arguments
OR
✅ Returns a function
```

***

## Example 1: Function as Argument

```javascript
function greet(name) {
  return `Hello ${name}`;
}

function execute(fn, value) {
  return fn(value);
}

console.log(
  execute(greet, "Sudhir")
);
```

Output:

```text
Hello Sudhir
```

Here:

```javascript
execute()
```

is a Higher-Order Function.

***

## Example 2: Function Returning Function

```javascript
function multiplier(x) {

  return function(y) {
    return x * y;
  };
}

const double =
  multiplier(2);

console.log(
  double(10)
);
```

Output:

```text
20
```

This uses:

```text
Higher-Order Functions
+
Closures
```

***

