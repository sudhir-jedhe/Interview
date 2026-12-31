# 16. What is the output?

```javascript
function show() {
  console.log(this.name);
}

const obj = {
  name: "John"
};

const bound = show.bind(obj);

new bound();
```

> **Output:**

```text
undefined
```

### Why?

Using `new` creates a fresh object. The bound `this` is ignored, so the new object has no `name` property.

---

