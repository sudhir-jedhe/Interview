# 14. `call()` on Arrow Function

```javascript
const show = () => {
  console.log(this);
};

show.call({
  x: 10
});
```

> **Output:**

The lexical `this` (not `{ x: 10 }`).

`call()` cannot change the `this` of an arrow function.

---

