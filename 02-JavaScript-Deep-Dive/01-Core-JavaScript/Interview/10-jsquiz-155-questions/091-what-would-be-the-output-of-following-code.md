# What would be the output of following code ?

### 2. What would be the output of following code ?

```javascript
var obj = {
  message: "Hello",
  innerMessage: !(function () {
    console.log(this.message);
  })(),
};

console.log(obj.innerMessage);
```

1. ReferenceError: this.message is not defined
2. undefined
3. Type Error
4. undefined true

<details><summary><b>Answer</b></summary>

1. undefined true

</details>

