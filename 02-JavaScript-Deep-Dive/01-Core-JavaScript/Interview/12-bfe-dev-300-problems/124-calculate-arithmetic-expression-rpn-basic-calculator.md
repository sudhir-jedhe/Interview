# Calculate Arithmetic Expression (RPN / Basic Calculator)

### 124. Calculate Arithmetic Expression (RPN / Basic Calculator)

Parses and computes basic arithmetic expressions containing `+`, `-`, `*`, `/`, and parentheses.

```javascript
function calculate(str) {
  const tokens = str.match(/\d+|[+\-*/()]/g) || [];
  const precedence = { '+': 1, '-': 1, '*': 2, '/': 2 };
  const values = [];
  const ops = [];

  function applyOp() {
    const op = ops.pop();
    const right = values.pop();
    const left = values.pop();

    switch (op) {
      case '+': values.push(left + right); break;
      case '-': values.push(left - right); break;
      case '*': values.push(left * right); break;
      case '/': values.push(Math.trunc(left / right)); break;
    }
  }

  for (const token of tokens) {
    if (!isNaN(token)) {
      values.push(Number(token));
    } else if (token === '(') {
      ops.push(token);
    } else if (token === ')') {
      while (ops.length > 0 && ops[ops.length - 1] !== '(') {
        applyOp();
      }
      ops.pop(); // Remove '('
    } else {
      while (
        ops.length > 0 &&
        ops[ops.length - 1] !== '(' &&
        precedence[ops[ops.length - 1]] >= precedence[token]
      ) {
        applyOp();
      }
      ops.push(token);
    }
  }

  while (ops.length > 0) {
    applyOp();
  }

  return values[0] ?? 0;
}

```

---

