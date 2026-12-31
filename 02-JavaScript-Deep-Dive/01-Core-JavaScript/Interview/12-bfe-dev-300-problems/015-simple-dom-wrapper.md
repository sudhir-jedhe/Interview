# Simple DOM Wrapper ($)

### 15. Simple DOM Wrapper (`$`)

```javascript
function $(el) {
  const element = typeof el === 'string' ? document.querySelector(el) : el;

  return {
    css(prop, val) {
      element.style[prop] = val;
      return this; // Enable chaining
    }
  };
}

```

---

