# Calculate Arithmetic Expression (Shunting-Yard)

**124. Calculate Arithmetic Expression (Shunting-Yard)**

```javascript
function calculate(str) {
  const ops = [],
    vals = [];
  const precedence = { "+": 1, "-": 1, "*": 2, "/": 2 };
  const apply = () => {
    const op = ops.pop(),
      b = vals.pop(),
      a = vals.pop();
    if (op === "+") vals.push(a + b);
    if (op === "-") vals.push(a - b);
    if (op === "*") vals.push(a * b);
    if (op === "/") vals.push(Math.trunc(a / b));
  };
  for (const token of tokenize(str)) {
    if (!isNaN(token)) vals.push(+token);
    else if (token === "(") ops.push(token);
    else if (token === ")") {
      while (ops[ops.length - 1] !== "(") apply();
      ops.pop();
    } else {
      while (ops.length && precedence[ops[ops.length - 1]] >= precedence[token])
        apply();
      ops.push(token);
    }
  }
  while (ops.length) apply();
  return vals[0];
}
```

