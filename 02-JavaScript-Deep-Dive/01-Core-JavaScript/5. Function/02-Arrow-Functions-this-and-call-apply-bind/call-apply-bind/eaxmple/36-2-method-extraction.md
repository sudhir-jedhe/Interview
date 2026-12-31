# 2. Method Extraction

```javascript
const obj = {
  name: "John",

  show() {
    console.log(this.name);
  }
};

const fn = obj.show;

fn();
```

> **Output:**

```text
undefined
```

`this` depends on **how the function is called**, not where it is defined.

---

