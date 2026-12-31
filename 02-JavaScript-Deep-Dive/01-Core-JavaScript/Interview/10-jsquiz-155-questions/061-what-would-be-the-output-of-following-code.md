# What would be the output of following code?

### 5. What would be the output of following code?

```javascript
(function () {
  console.log(typeof displayFunc);
  var displayFunc = function () {
    console.log("Hi I am inside displayFunc");
  };
})();
```

1. undefined
2. function
3. 'Hi I am inside displayFunc'
4. ReferenceError: displayFunc is not defined

<details><summary><b>Answer</b></summary>

1. undefined

</details>

