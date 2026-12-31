# Question 35. Fix the bug using ES5 only

## Question 35. Fix the bug using ES5 only

```javascript
var arr = [10, 32, 65, 2];
for (var i = 0; i < arr.length; i++) {
  setTimeout(function () {
    console.log("The index of this number is: " + i);
  }, 3000);
}
```

<details><summary><b>Answer</b></summary>

For ES6, you can just replace `var i` with `let i`.

For ES5, you need to create a function scope like here:

```javascript
var arr = [10, 32, 65, 2];
for (var i = 0; i < arr.length; i++) {
  setTimeout(
    (function (j) {
      return function () {
        console.log("The index of this number is: " + j);
      };
    })(i),
    3000,
  );
}
```

This can also achieve by forEach (allows you to keep that variable within the forEach’s scope)

```javascript
var arr = [10, 32, 65, 2];
arr.forEach(function (ele, i) {
  setTimeout(function () {
    console.log("The index of this number is: " + i);
  }, 3000);
});
```

</details>

