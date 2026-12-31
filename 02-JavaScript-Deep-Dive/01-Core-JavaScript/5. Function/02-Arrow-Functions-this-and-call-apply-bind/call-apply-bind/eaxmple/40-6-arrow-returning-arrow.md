# 6. Arrow Returning Arrow

```javascript
const obj = {
  name: "John",

  show() {
    return () => {
      console.log(this.name);
    };
  }
};

const fn = obj.show();

fn.call({
  name: "Alice"
});
```

<details><summary>Show Output</summary>


```text
John
```

Arrow functions ignore `call()`.

---


</details>

