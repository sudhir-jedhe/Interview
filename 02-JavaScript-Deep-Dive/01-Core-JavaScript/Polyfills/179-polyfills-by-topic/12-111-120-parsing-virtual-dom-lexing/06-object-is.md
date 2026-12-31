# Object Is

**116. `Object.is()**`

```javascript
function objectIs(a, b) {
  if (a === b) return a !== 0 || 1 / a === 1 / b;
  return a !== a && b !== b;
}
```

