# BigInt Subtraction with Sign

**77. BigInt Subtraction with Sign**

```javascript
function subtractWithSign(a, b) {
  const invB = b[0] === "-" ? b.slice(1) : "-" + b.replace(/^\+/, "");
  return addWithSign(a, invB);
}
```

