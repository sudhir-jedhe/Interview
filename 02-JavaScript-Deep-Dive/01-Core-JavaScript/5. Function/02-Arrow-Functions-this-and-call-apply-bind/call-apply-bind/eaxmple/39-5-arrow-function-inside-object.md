# 5. Arrow Function Inside Object

```javascript
const obj = {
  name: "John",

  show: () => {
    console.log(this.name);
  }
};

obj.show();
```

> **Output:**

```text
undefined
```

Arrow functions don't create their own `this`.

---

