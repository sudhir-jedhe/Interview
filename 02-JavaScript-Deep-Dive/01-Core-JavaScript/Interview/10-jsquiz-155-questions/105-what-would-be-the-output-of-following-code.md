# What would be the output of following code ?

### 1. What would be the output of following code ?

```javascript
(function () {
  var greet = "Hello World";
  var toGreet = [].filter.call(greet, function (element, index) {
    return index > 5;
  });
  console.log(toGreet);
})();
```

1. Hello World
2. undefined
3. World
4. [ 'W', 'o', 'r', 'l', 'd' ]

<details><summary><b>Answer</b></summary>

1. [ 'W', 'o', 'r', 'l', 'd' ]

</details>

