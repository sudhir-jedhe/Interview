# 11. Destructuring

```javascript
const obj = {
  name: "John",

  show() {
    console.log(this.name);
  }
};

const { show } = obj;

show();
```

> **Output:**

```text
undefined
```

Destructuring extracts the function without its object context.

---

