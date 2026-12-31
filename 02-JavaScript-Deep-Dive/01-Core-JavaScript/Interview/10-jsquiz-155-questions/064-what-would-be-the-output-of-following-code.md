# What would be the output of following code?

### 8. What would be the output of following code?

```javascript
var employeeId = "abc123";

function foo() {
  employeeId();
  return;

  function employeeId() {
    console.log(typeof employeeId);
  }
}
foo();
```

1. undefined
2. function
3. string
4. ReferenceError: employeeId is not defined

<details><summary><b>Answer</b></summary>

1. 'function'

</details>

