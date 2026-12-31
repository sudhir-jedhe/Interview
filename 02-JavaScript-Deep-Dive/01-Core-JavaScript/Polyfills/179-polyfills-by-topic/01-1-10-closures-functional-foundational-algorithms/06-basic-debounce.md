# Basic Debounce

**6. Basic `debounce()**`

```javascript
function debounce(func, wait) {
  let timer = null;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => func.apply(this, args), wait);
  };
}
```

