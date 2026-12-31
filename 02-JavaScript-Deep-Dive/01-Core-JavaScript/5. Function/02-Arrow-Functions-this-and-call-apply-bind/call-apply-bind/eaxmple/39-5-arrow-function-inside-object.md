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

<details><summary>Show Output</summary>


```text
undefined
```

Arrow functions don't create their own `this`.

---


</details>

