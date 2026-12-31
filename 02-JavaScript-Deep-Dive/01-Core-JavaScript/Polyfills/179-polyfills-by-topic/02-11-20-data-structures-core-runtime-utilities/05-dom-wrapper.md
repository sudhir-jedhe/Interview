# DOM Wrapper ($)

**15. DOM Wrapper (`$`)**

```javascript
function $(el) {
  return {
    element: typeof el === "string" ? document.querySelector(el) : el,
    css(prop, val) {
      if (this.element) this.element.style[prop] = val;
      return this;
    },
  };
}
```

