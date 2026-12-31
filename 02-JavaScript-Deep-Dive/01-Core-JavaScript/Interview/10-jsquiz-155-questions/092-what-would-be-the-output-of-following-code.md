# What would be the output of following code ?

### 3. What would be the output of following code ?

```javascript
var obj = {
  message: "Hello",
  innerMessage: function () {
    return this.message;
  },
};

console.log(obj.innerMessage());
```

1. Hello
2. undefined
3. Type Error
4. ReferenceError: this.message is not defined

<details><summary><b>Answer</b></summary>

1. Hello

</details>

