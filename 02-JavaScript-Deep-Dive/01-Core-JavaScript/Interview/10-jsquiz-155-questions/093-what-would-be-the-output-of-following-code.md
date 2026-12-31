# What would be the output of following code ?

### 4. What would be the output of following code ?

```javascript
var obj = {
  message: "Hello",
  innerMessage: function () {
    (function () {
      console.log(this.message);
    })();
  },
};
console.log(obj.innerMessage());
```

1. Type Error
2. Hello
3. undefined
4. ReferenceError: this.message is not defined

<details><summary><b>Answer</b></summary>

1. undefined

</details>

