# Function Composition & pipe()

### 11. Function Composition & `pipe()`

Function composition is the process of combining two or more functions to produce a new function. In `pipe()`, functions are executed from **left-to-right**, passing the output of each function as input to the next.

```javascript
function pipe(funcs) {
  return function (initialValue) {
    return funcs.reduce((acc, fn) => fn(acc), initialValue);
  };
}

```

---

