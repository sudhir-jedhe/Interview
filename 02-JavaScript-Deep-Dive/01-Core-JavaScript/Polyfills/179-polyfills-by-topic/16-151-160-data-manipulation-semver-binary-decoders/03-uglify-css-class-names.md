# Uglify CSS Class Names

**153. Uglify CSS Class Names**

```javascript
const getUniqueClassName = (() => {
  let index = 0;
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return () => {
    let n = index++,
      name = "";
    while (n >= 0) {
      name = chars[n % chars.length] + name;
      n = Math.floor(n / chars.length) - 1;
    }
    return name;
  };
})();
```

