# Implement Basic debounce()

### 6. Implement Basic `debounce()`

```javascript
function debounce(fn, wait) {
  let timer = null;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, wait);
  };
}

```

---

