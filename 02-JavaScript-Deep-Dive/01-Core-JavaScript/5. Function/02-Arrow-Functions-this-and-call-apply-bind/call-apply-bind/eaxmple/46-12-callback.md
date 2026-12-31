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

<details><summary>Show Output</summary>


```text
undefined
```

---


</details>

