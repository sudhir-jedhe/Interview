# 6. What does `bind()` return?

It returns a **new function**.

```javascript
function greet() {}

const bound = greet.bind({});

console.log(typeof bound); // "function"
```

---

