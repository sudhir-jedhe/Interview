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

<details><summary>Show Output</summary>


```text
John
undefined
```

---


</details>

