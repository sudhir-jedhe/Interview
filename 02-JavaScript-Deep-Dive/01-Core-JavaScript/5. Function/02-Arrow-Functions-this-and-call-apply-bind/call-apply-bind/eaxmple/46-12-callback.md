# 12. Callback

```javascript
const obj = {
  name: "John",

  show() {
    console.log(this.name);
  }
};

function execute(fn) {
  fn();
}

execute(obj.show);
```

> **Output:**

```text
undefined
```

---

