# 9. Object Reference Trick

```javascript
const obj = {
  name: "John",

  show() {
    console.log(this.name);
  }
};

const another = {
  name: "Alice",
  show: obj.show
};

another.show();
```

<details><summary>Show Output</summary>


```text
Alice
```

`this` is determined by the object before the dot (`another.show()`).

---


</details>

