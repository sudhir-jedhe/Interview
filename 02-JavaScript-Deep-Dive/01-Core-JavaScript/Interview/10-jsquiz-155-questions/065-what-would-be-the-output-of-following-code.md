# What would be the output of following code?

### 9. What would be the output of following code?

```javascript
function foo() {
  employeeId();
  var product = "Car";
  return;

  function employeeId() {
    console.log(product);
  }
}
foo();
```

1. undefined
2. Type Error
3. 'Car'
4. ReferenceError: product is not defined

> **Answer:**

1. undefined

