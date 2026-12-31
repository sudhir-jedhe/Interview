# What would be the output of following code ?

### 4. What would be the output of following code ?

```javascript
var employeeId = "aq123";
(function Employee() {
  try {
    throw "foo123";
  } catch (employeeId) {
    console.log(employeeId);
  }
  console.log(employeeId);
})();
```

1. foo123 aq123
2. foo123 foo123
3. aq123 aq123
4. foo123 undefined

<details><summary><b>Answer</b></summary>

1. foo123 aq123

</details>

## Call, Apply, Bind

