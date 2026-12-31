# What would be the output of following code ?

### 5. What would be the output of following code ?

```javascript
function mul(x) {
  return function (y) {
    return {
      result: x * y,
      sum: function (z) {
        return x * y + z;
      },
    };
  };
}
console.log(mul(2)(3).result);
console.log(mul(2)(3).sum(4));
```

1. 6, 10
2. undefined undefined
3. Reference Error
4. 10, 6

<details><summary><b>Answer</b></summary>

1. 6, 10

</details>

