# What would be the output of following code ?

### 1. What would be the output of following code ?

```javascript
(function () {
  function sayHello() {
    var name = "Hi John";
    return;
    {
      fullName: name;
    }
  }
  console.log(sayHello().fullName);
})();
```

1. Hi John
2. undefined
3. Reference Error
4. Uncaught TypeError: Cannot read property 'fullName' of undefined

<details><summary><b>Answer</b></summary>

1. Uncaught TypeError: Cannot read property 'fullName' of undefined

</details>

