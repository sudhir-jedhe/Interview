# 3. `setTimeout`

```javascript
const obj = {
  name: "John",

  show() {
    setTimeout(function () {
      console.log(this.name);
    }, 0);
  }
};

obj.show();
```

> **Output:**

```text
undefined
```

### Fix

```javascript
setTimeout(() => {
  console.log(this.name);
});
```

Output

```text
John
```

---

