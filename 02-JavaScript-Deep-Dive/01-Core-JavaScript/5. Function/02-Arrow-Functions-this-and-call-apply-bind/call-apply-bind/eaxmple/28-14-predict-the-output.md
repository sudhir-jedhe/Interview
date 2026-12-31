# 14. Predict the output

```javascript
const obj = {
  x: 10,

  show() {
    return () => {
      console.log(this.x);
    };
  }
};

const fn = obj.show();

fn.call({ x: 50 });
```

<details><summary>Show Output</summary>


```
10
```

The returned arrow function captures `this` from `show()`, so `call()` has no effect.

---


</details>

