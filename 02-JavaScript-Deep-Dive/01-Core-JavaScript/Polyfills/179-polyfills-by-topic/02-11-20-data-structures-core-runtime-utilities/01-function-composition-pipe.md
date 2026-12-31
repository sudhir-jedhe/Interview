# Function Composition Pipe

**11. Function Composition `pipe()**`

```javascript
function pipe(funcs) {
  return (arg) => funcs.reduce((res, fn) => fn(res), arg);
}
```

