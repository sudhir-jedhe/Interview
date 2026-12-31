# What would be the output of following code?

### 7. What would be the output of following code?

```javascript
var employeeId = "abc123";

function foo() {
  employeeId = "123bcd";
  return;

  function employeeId() {}
}
foo();
console.log(employeeId);
```

1. undefined
2. '123bcd'
3. 'abc123'
4. ReferenceError: employeeId is not defined

<details><summary><b>Answer</b></summary>

1. 'abc123'

</details>

