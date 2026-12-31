# What would be the output of following code ?

### 1. What would be the output of following code ?

```javascript
function passWordMngr() {
  var password = "12345678";
  this.userName = "John";
  return {
    pwd: password,
  };
}
// Block End
var userInfo = passWordMngr();
console.log(userInfo.pwd);
console.log(userInfo.userName);
```

1. 12345678 Window
2. 12345678 John
3. 12345678 undefined
4. undefined undefined

<details><summary><b>Answer</b></summary>

1. 12345678 undefined

</details>

