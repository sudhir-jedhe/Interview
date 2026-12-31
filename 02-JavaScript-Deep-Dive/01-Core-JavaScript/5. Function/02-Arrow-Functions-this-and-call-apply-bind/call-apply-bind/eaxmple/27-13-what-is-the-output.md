# 13. What is the output?

```javascript
const obj = {
  x: 5,

  show() {
    console.log(this.x);
  }
};

const another = {
  x: 100
};

another.show = obj.show;

another.show();
```

<details><summary>Show Output</summary>


```
100
```

`this` depends on **how the function is called**, not where it was defined.

---


</details>

