# What would be the output of following code?

### 8. What would be the output of following code?

```javascript
(function () {
  var numbers = [2, 3, 4, 8, 9, 11, 13, 12, 16];
  var even = numbers.filter(function (element, index) {
    return element % 2 === 0;
  });
  console.log(even);

  var containsDivisibleby3 = numbers.some(function (element, index) {
    return element % 3 === 0;
  });

  console.log(containsDivisibleby3);
})();
```

1. [ 2, 4, 8, 12, 16 ] [ 0, 3, 0, 0, 9, 0, 12]
2. [ 2, 4, 8, 12, 16 ] [ 3, 9, 12]
3. [ 2, 4, 8, 12, 16 ] true
4. [ 2, 4, 8, 12, 16 ] false

<details><summary><b>Answer</b></summary>

1. [ 2, 4, 8, 12, 16 ] true

</details>

