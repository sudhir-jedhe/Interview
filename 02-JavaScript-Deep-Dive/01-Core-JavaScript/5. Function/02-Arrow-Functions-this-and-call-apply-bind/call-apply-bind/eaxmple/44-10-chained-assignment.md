# 10. Chained Assignment

```javascript
const obj = {
  name: "John",

  show() {
    console.log(this.name);
  }
};

const fn = obj.show;

obj.show();
fn();
```

> **Output:**

```text
John
undefined
```

---

