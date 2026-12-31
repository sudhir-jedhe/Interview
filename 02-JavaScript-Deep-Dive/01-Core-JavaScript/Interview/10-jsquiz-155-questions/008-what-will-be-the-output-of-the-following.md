# Question 8. What will be the output of the following code?

## Question 8. What will be the output of the following code?

```javascript
var output = (function (x) {
  delete x;
  return x;
})(0);

console.log(output);
```

<details><summary><b>Answer</b></summary>

The code above will output `0` as output. `delete` operator is used to delete a property from an object. Here `x` is not an object, it's a **local variable**. `delete` operator doesn't affect local variables.

</details>

