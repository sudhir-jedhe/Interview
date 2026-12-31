# What would be the output of following code?

### 4. What would be the output of following code?

```javascript
var employeeId = "1234abe";
(function () {
  console.log(employeeId);
  var employeeId = "122345";
  (function () {
    var employeeId = "abc1234";
  })();
})();
```

1. '122345'
2. undefined
3. '1234abe'
4. ReferenceError: employeeId is not defined

<details><summary><b>Answer</b></summary>

1. undefined

</details>

