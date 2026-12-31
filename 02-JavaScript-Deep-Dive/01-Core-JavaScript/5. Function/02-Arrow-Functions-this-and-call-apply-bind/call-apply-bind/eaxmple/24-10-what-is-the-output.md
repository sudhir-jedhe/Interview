# 10. What is the output?

```javascript
function show() {
  console.log(this.name);
}

const obj = {
  name: "John"
};

const fn = show.bind(obj);

setTimeout(fn, 1000);
```

> **Output:**

```text
John
```

Without `bind()`, `this` would not refer to `obj`.

---

